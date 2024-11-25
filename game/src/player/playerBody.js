import { Vector2 } from "../framework/vector2";
import { Collider } from "../framework/collider";

export class PlayerBody
{
	constructor(position, objectSize)
	{
		// Transform
		this.position = position;
		this.objectSize = objectSize;

		// Movement
		this.velocity = new Vector2(0, 0);
		this.acceleration = 0.75;
		this.deceleration = 0.5;
		this.maxVelocity = 7;
		this.minVelocity = -7;

		// Physics
		this.mass = 1;
		this.gravity = 0;

		// Jumping
		this.grounded = false;
		this.jumping = false;
		this.jumpTime = 0;
		this.jumpBufferTime = .05;
		this.jumpBufferTimer = 0;
		this.hasJumpBuffer = false;
		this.appliedVerticalForce = 0;
		this.airAcceleration = 0.5;
		this.airDeceleration = 0.35;

		// Collider
		this.collider = new Collider(position, objectSize);
		this.collisionTiles = [];

		this.isPushable = true;
	}

	setPosition(newPosition)
	{
		this.position = newPosition;
		this.velocity = new Vector2(0, 0);
		this.appliedVerticalForce = 0;
		this.gravity = 0;
		this.collider = new Collider(this.position, this.objectSize);
	}

	draw(p, image, drawSize)
	{
		p.push();
		p.translate(this.position.x - this.objectSize.x/4, this.position.y);
		p.image(image, 0, 0, drawSize.x, drawSize.y);
		p.pop();
	}


	input(p)
	{
		let input = new Vector2(0, 0);

		let isJumping = p.keyIsDown(87) || p.keyIsDown(38) || p.keyIsDown(32); // W, UP ARROW, SPACE
		let isFalling = p.keyIsDown(83) || p.keyIsDown(40); // S, DOWN ARROW
		let isMovingLeft = p.keyIsDown(65) || p.keyIsDown(37); // A, LEFT ARROW
		let isMovingRight = p.keyIsDown(68) || p.keyIsDown(39); // D, RIGHT ARROW

		if (isMovingRight)
			input.x = 1.1;
		if (isMovingLeft)
			input.x = -1.1;

		if (isJumping)
			input.y = 1;
		if (isFalling)
			input.y = -1;

		return input;
	}

	update(p, gravitationalConstant, collidableTiles, canvasWidth)
	{
		let input = new Vector2(0, 0);
		let shouldJump = input.y == 1;
		let shouldFall = input.y == -1;

		//the velocity can not pass the maximum or minimum velocity.
		this.velocity.x = Math.max(this.minVelocity, Math.min(this.maxVelocity, this.velocity.x));

		this.checkCollisions(p, collidableTiles, canvasWidth);
		this.horizontalMovement(input);
		this.verticalMovement(p, shouldJump, shouldFall);

		//when grounded reset the gravity to zero
		this.gravity = this.grounded ? 0 : this.mass * gravitationalConstant;

		//add all the forces to the locations
		this.velocity.y = this.appliedVerticalForce + this.gravity
		this.position.x += this.velocity.x;
		this.position.y -= this.velocity.y;

		p.push();
		p.translate(this.position.x, this.position.y);
		p.fill(255, 0, 0, 10);
		p.rect(0, 0, this.objectSize.x, this.objectSize.y);
		p.pop();

		return this.velocity;
	}

	verticalMovement(p, shouldJump, shouldFall)
	{
		//when you press up enable jumping and start adding to the jumptime
		if (shouldJump || this.hasJumpBuffer)
		{
			if (this.grounded)
			{
				this.jumping = true;
				this.jumpTime += 0.5;
				this.hasJumpBuffer = false;
				this.jumpBufferTimer = 0;
			}
			else if (shouldJump)
			{
				this.hasJumpBuffer = true;
				this.jumpBufferTimer = this.jumpBufferTime;
			}
		}

		if (this.jumpBufferTimer > 0)
		{
			this.jumpBufferTimer -= p.deltaTime / 1000;
		}
		else
		{
			this.hasJumpBuffer = false;
			this.jumpBufferTimer = 0;
		}

		if (shouldFall && this.grounded == false)
			this.appliedVerticalForce = -5;

		if (this.jumping == true)
		{
			if (this.jumpTime <= 1)
			{
				this.appliedVerticalForce = 25;
				this.jumping = false;
			}
		}
		else if (this.appliedVerticalForce >= 0)
		{
			this.appliedVerticalForce -= 1;
		}

		if (this.jumping == false)
			this.jumpTime = 0;
	}


	horizontalMovement(input)
	{
		if (!this.isPushable)
			input.x = 0;

		if (input > .1 || input < -.1)
		{
			this.velocity.x += input;
		}
		else
		{
			if (this.velocity.x >= 0)
			{
				this.velocity.x -= this.deceleration;
				if (this.velocity.x <= 0)
					this.velocity.x = 0;
			}
			else if (this.velocity.x <= 0)
			{
				this.velocity.x += this.deceleration;
				if (this.velocity.x >= 0)
					this.velocity.x = 0;
			}
		}
	}

	checkCollisions(p, collidableTiles, canvasWidth)
	{
		this.grounded = false;
		this.collisionTiles = [];

		const closeTiles = collidableTiles.filter(tile =>
			Math.abs(tile.position.x - this.position.x) < this.objectSize.x * 2 &&
			Math.abs(tile.position.y - this.position.y) < this.objectSize.y * 2
		);

		const selfTileIndex = closeTiles.findIndex(collider =>
			collider.tile === "body" &&
			collider.position.x === this.position.x &&
			collider.position.y === this.position.y &&
			collider.size.x === this.objectSize.x &&
			collider.size.y === this.objectSize.y
		);

		if (selfTileIndex !== -1) {
			closeTiles.splice(selfTileIndex, 1);
		}

		for (let i = 0; i < closeTiles.length; i++)
			closeTiles[i].draw(p, 0, 255, 255);

		const maxCollisionPasses = 3;
		let collisionOccurred = true;
		let passCount = 0;

		while (collisionOccurred && passCount < maxCollisionPasses)
		{
			collisionOccurred = false;

			for (let i = 0; i < closeTiles.length; i++)
			{
				const previousPosition = new Vector2(this.position.x, this.position.y);

				if (this.handleTileCollision(p, closeTiles[i]))
					this.collisionTiles.push(closeTiles[i]);

				if (previousPosition.x !== this.position.x || previousPosition.y !== this.position.y)
					collisionOccurred = true;
			}

			passCount++;
		}

		if (this.position.x < 0)
		{
			this.position.x = 0;
			this.velocity.x = 0;
		}
		else if (this.position.x + this.objectSize.x > canvasWidth)
		{
			this.position.x = canvasWidth - this.objectSize.x;
			this.velocity.x = 0;
		}
	}

	handleTileCollision(p, tile)
	{
		let oldPlayer = new Collider
		(
			new Vector2(this.collider.position.x - this.velocity.x, this.collider.position.y + this.velocity.y),
			this.collider.size
		);

		if (!tile.checkCollision(tile, this.collider))
			return false;

		tile.draw(p, 255, 0, 0);

		const offset = .01;

		if (oldPlayer.b <= tile.t && this.collider.b > tile.t)
		{
			this.position.y = tile.t - this.objectSize.y - offset;
			this.velocity.y = 0;
			this.appliedVerticalForce = 0;
			this.grounded = true;
		}
		else if (oldPlayer.r <= tile.l && this.collider.r > tile.l)
		{
			this.position.x = tile.l - this.objectSize.x - offset;
			this.velocity.x = 0;
			console.log("left");
		}
		else if (oldPlayer.l >= tile.r && this.collider.l < tile.r)
		{
			this.position.x = tile.r + offset;
			this.velocity.x = 0;
			console.log("right");
			this.isPushable = false;
		}
		else if (oldPlayer.t >= tile.b && this.collider.t < tile.b)
		{
			this.position.y = tile.b + offset;
			this.velocity.y = 0;
			this.appliedVerticalForce = 10;
			console.log("top");
			this.isPushable = false;
		}

		return true;
	}
}