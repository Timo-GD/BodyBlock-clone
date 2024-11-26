import { Vector2 } from "../framework/vector2";
import { Collider } from "../framework/collider";

export class PlayerBody
{
	constructor(position, objectSize, playerDirection)
	{
		// Transform
		this.position = position;
		this.objectSize = objectSize;
		this.playerDirection = playerDirection;

		// Movement
		this.velocity = new Vector2(0, 0);
		this.acceleration = 0.75;
		this.deceleration = .1;
		this.grounded = false;
		this.appliedVerticalForce = 0;

		// Physics
		this.mass = 1;
		this.gravity = 0;

		// Collision
		this.collider = new Collider(position, objectSize);
		this.collisionTiles = [];
		this.isPushable = true;
	}

	draw(p, image, drawSize)
	{
		p.push();
		
		let newPosition = new Vector2(this.position.x, this.position.y);
		let addition = this.playerDirection > 0 ? -this.objectSize.x/4 : this.objectSize.x * 1.2;
		newPosition.x += addition;

		p.translate(newPosition.x, newPosition.y);
		p.scale(this.playerDirection, 1);
		p.image(image, 0, 0, drawSize.x, drawSize.y);
		p.pop(); 
	}

	update(p, gravitationalConstant, collidableTiles, canvasWidth)
	{
		this.checkCollisions(p, collidableTiles, canvasWidth);
		this.horizontalMovement();
		this.verticalMovement(gravitationalConstant);

		this.velocity.y = this.appliedVerticalForce + this.gravity
		this.position.x += this.velocity.x;
		this.position.y -= this.velocity.y;

		return this.velocity;
	}

	verticalMovement(gravitationalConstant)
	{
		if (this.appliedVerticalForce >= 0)
			this.appliedVerticalForce -= 1;

		this.gravity = this.grounded ? 0 : this.mass * gravitationalConstant;
	}


	horizontalMovement(input = 0)
	{
		if (!this.isPushable)
			input = 0;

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