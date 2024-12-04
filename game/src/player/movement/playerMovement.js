import { Vector2 } from "../../framework/vector2";
import { Collider } from "../../framework/collider";

export class PlayerMovement
{
	constructor(position, objectSize)
	{
		// Constants
		this.speed = 5.5;
		this.acceleration = 0.75;
		this.deceleration = 0.5;

		this.airAcceleration = 0.5;
		this.airDeceleration = 0.35;
		this.jumpForce = 27.5;
		this.jumpBufferTime = .05;
		this.coyoteTime = .075;

		this.fallMultiplier = -5;
		this.mass = 1.25;


		// Transform
		this.position = position;
		this.objectSize = objectSize;

		// Physics
		this.gravity = 0;
		this.velocity = new Vector2(0, 0);

		// Jumping
		this.grounded = false;
		this.jumping = false;
		this.jumpTime = 0;
		this.jumpBufferTimer = 0;
		this.hasJumpBuffer = false;
		this.verticalForce = 0;
		this.coyoteCounter = 0;
		this.startCoyoteTimer = false;

		// Collider
		this.collider = new Collider(position, objectSize);
		this.collisionTiles = [];

	}

	setPosition(newPosition)
	{
		this.position = newPosition;
		this.velocity = new Vector2(0, 0);
		this.verticalForce = 0;
		this.gravity = 0;
		this.collider = new Collider(this.position, this.objectSize);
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

	movement(p, level)
	{
		let input = this.input(p);

		this.velocity.x = Math.max(-this.speed, Math.min(this.speed, this.velocity.x));

		this.checkCollisions(p, level.collidableTiles);
		this.horizontalMovement(input);
		this.verticalMovement(p, input);

		this.gravity = this.grounded ? 0 : this.mass * level.gravity;

		this.velocity.y = this.verticalForce + this.gravity
		this.position.x += this.velocity.x;
		this.position.y -= this.velocity.y;

		return this.velocity;
	}

	verticalMovement(p, input)
	{
		if (input.y == 1 || this.hasJumpBuffer)
		{
			if (this.grounded)
			{
				this.jumping = true;
				this.jumpTime += 0.5;
				this.hasJumpBuffer = false;
				this.jumpBufferTimer = 0;
			}
			else if (input.y == 1)
			{
				this.hasJumpBuffer = true;
				this.jumpBufferTimer = this.jumpBufferTime;
			}
		}

		if (this.grounded && !this.jumping)
			this.coyoteCounter = this.coyoteTime;
		else
			this.coyoteCounter -= p.deltaTime / 1000;

		if (this.coyoteCounter >= 0 && this.verticalForce <= 0 && input.y == 1)
		{
			this.jumping = true;
			this.jumpTime += 0.5;
			this.hasJumpBuffer = false;
			this.jumpBufferTimer = 0;
			this.coyoteCounter = 0;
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

		if (input.y == -1 && this.grounded == false)
			this.verticalForce = this.fallMultiplier;

		if (this.jumping == true)
		{
			if (this.jumpTime <= 1)
			{
				this.verticalForce = this.jumpForce;
				this.jumping = false;
			}
		}
		else if (this.verticalForce >= 0)
		{
			this.verticalForce -= 1;
		}

		if (this.jumping == false)
			this.jumpTime = 0;
	}


	horizontalMovement(input)
	{
		//Bug with the input, that when you hold up whilst moving and then let go of the left or right arrow you continue to move forward, because the input magnitude is greater than 1 because jumping makes the magnitude also 1;
		if (input.magnitude() >= 1.1)
		{
			//when you move whilst you were still going left you go right quicker to slow down the speed at which you were going left
			//tile.colliderwise move right at a normal rate
			//when you are in the air you also move slower
			if (this.velocity.magnitude() >= 1.1)
			{
				if (this.grounded)
					this.velocity.x += this.deceleration * input.x;
				else
					this.velocity.x += this.airDeceleration * input.x;
			}
			else
			{
				if (this.grounded)
					this.velocity.x += this.acceleration * input.x;
				else
					this.velocity.x += this.airAcceleration * input.x;
			}

			//works the same as going right
		}
		else
		{
			//when you stop moving you will slowly slow down until you are standing still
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

	checkCollisions(p, collidableTiles)
	{
		this.grounded = false;
		this.collisionTiles = [];

		const closeTiles = collidableTiles.filter
		(tile =>
			Math.abs(tile.position.x - this.position.x) < this.objectSize.x * 2 &&
			Math.abs(tile.position.y - this.position.y) < this.objectSize.y * 2
		);

		// for (let i = 0; i < closeTiles.length; i++)
		// {
		// 	if (closeTiles[i] == undefined)
		// 	{
		// 		closeTiles.splice(i, 1);
		// 		i--;
		// 	}
		// }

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

		const offset = .01;

		if (oldPlayer.b <= tile.t && this.collider.b > tile.t)
		{
			this.position.y = tile.t - this.objectSize.y - offset;
			this.velocity.y = 0;
			this.verticalForce = 0;
			this.grounded = true;
		}
		else if (oldPlayer.r <= tile.l && this.collider.r > tile.l)
		{
			this.position.x = tile.l - this.objectSize.x - offset;
			this.velocity.x = 0;
		}
		else if (oldPlayer.l >= tile.r && this.collider.l < tile.r)
		{
			this.position.x = tile.r + offset;
			this.velocity.x = 0;
		}
		else if (oldPlayer.t >= tile.b && this.collider.t < tile.b)
		{
			this.position.y = tile.b + offset;
			this.velocity.y = 0;
			this.verticalForce = 10;
		}

		return true;
	}
}