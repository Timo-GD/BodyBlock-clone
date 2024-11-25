import { Vector2 } from "../framework/vector2";
import { Collider } from "../framework/collider";

export class PlayerBody
{
	constructor(position, size, displaySize)
	{
		this.position = position;
		this.objectSize = size;
		this.velocity = new Vector2(0, 0);
		this.acceleration = 0.75;
		this.deceleration = 0.5;
		this.maxVelocity = 7;
		this.minVelocity = -7;
		this.displaySize = displaySize;
		this.mass = 1;
		this.gravity = 0;
		this.collider = new Collider(position, size);
		this.appliedVerticalForce = 0;
	}

	draw(p, playerImage)
	{
		p.image(playerImage, this.position.x, this.position.y, this.displaySize.x, this.displaySize.y);
	}

	update(p, gravitationalConstant, collidableTiles, playerImage)
	{
		this.collider.position = this.position;
		this.movement(p, gravitationalConstant, collidableTiles);
		this.draw(p, playerImage);
	}

	movement(p, gravitationalConstant, collidableTiles, canvasWidth)
	{
		this.verticalMovement(p, gravitationalConstant);
		this.checkCollisions(p, collidableTiles, p.width);
		//this.horizontalMovement(p);
	}

	verticalMovement(p, gravitationalConstant)
	{
		this.gravity = this.grounded ? 0 : this.mass * gravitationalConstant;
		this.velocity.y = this.appliedVerticalForce + this.gravity
		this.position.x += this.velocity.x;
		this.position.y -= this.velocity.y;
	}

	horizontalMovement(p, velocityX)
	{
		//console.log(this.noPush)
		if (!this.noPush)
		{
			this.position.x += velocityX;
		}
	}
	checkCollisions(p, collidableTiles, canvasWidth)
	{

		this.grounded = false;
		this.noPush = false;

		const closeTiles = collidableTiles.filter
		(tile =>
			Math.abs(tile.position.x - this.position.x) < this.objectSize.x * 2 &&
			Math.abs(tile.position.y - this.position.y) < this.objectSize.y * 2
		);

		const selfTileIndex = closeTiles.findIndex
		(collider =>
			collider.tile === "body" &&
			collider.position.x === this.position.x &&
			collider.position.y === this.position.y &&
			collider.size.x === this.objectSize.x &&
			collider.size.y === this.objectSize.y
		);

		if (selfTileIndex !== -1)
			closeTiles.splice(selfTileIndex, 1);

		// for (let i = 0; i < closeTiles.length; i++)
		// 	closeTiles[i].draw(p, 255, 0, 0);

		const maxCollisionPasses = 3;
		let collisionOccurred = true;
		let passCount = 0;

		while (collisionOccurred && passCount < maxCollisionPasses)
		{
			collisionOccurred = false;

			for (let i = 0; i < closeTiles.length; i++)
			{
				const previousPosition = new Vector2(this.position.x, this.position.y);

				this.handleTileCollision(p, closeTiles[i]);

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
		)

		oldPlayer.draw(p, 0, 255, 0);
		this.collider.draw(p, 0, 0, 255);

		if (!tile.checkCollision(tile, this.collider))
			return;

		tile.draw(p);

		const offset = .01;

		if (oldPlayer.b <= tile.t && this.collider.b > tile.t)
		{
			this.position.y = tile.t - this.objectSize.y - offset;
			this.velocity.y = 0;
			this.appliedVerticalForce = 0;
			this.grounded = true;
		}
		else if (oldPlayer.t >= tile.b && this.collider.t < tile.b)
		{
			this.position.y = tile.b + offset;
			this.velocity.y = 0;
			this.appliedVerticalForce = 10;
		}



		if (oldPlayer.r <= tile.l && this.collider.r > tile.l)
		{
			console.log("1")
			this.position.x = tile.l - this.objectSize.x - offset;
			this.velocity.x = 0;
			//this.noPush = true;
		}
		else if (oldPlayer.l >= tile.r && this.collider.l < tile.r)
		{
			console.log("2")
			this.position.x = tile.r + offset;
			this.velocity.x = 0;
			//this.noPush = true;
		}

	}

}