import { Vector2 } from "../framework/vector2";
import { Collider } from "../framework/collider";

export class PlayerBody{
    constructor(position, size, displaySize){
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

    draw(p, playerImage){
        p.image(playerImage, this.position.x, this.position.y, this.displaySize.x, this.displaySize.y);
    }

    update(p, gravitationalConstant, collidableTiles, playerImage){
        this.movement(p, gravitationalConstant, collidableTiles);
        this.draw(p, playerImage);
    }

    movement(p, gravitationalConstant, collidableTiles, canvasWidth){
        this.verticalMovement(p, gravitationalConstant);
        this.horizontalMovement(p);
        this.checkCollisions(p, collidableTiles, p.width);
    }

    verticalMovement(p, gravitationalConstant){
        this.gravity = this.grounded ? 0 : this.mass * gravitationalConstant;
        this.velocity.y = this.appliedVerticalForce + this.gravity
		this.position.x += this.velocity.x;
		this.position.y -= this.velocity.y;
    }

    horizontalMovement(p){
        return;
    }
    checkCollisions(p, collidableTiles, canvasWidth)
	{
		this.grounded = false;

		const closeTiles = collidableTiles.filter
		(tile =>
			Math.abs(tile.collider.position.x - this.position.x) < this.objectSize.x * 2 &&
			Math.abs(tile.collider.position.y - this.position.y) < this.objectSize.y * 2
		);

		
        for (let i = 0; i < closeTiles.length; i++)
			closeTiles[i].collider.draw(p, 255, 0, 0);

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
        console.log(tile);

		let oldPlayer = new Collider
		(
			new Vector2(this.collider.position.x - this.velocity.x, this.collider.position.y + this.velocity.y),
			this.collider.size
		)

        console.log(oldPlayer);

		if (!tile.collider.checkCollision(tile.collider, this.collider))
			return;

		tile.collider.draw(p);

		const offset = .01;

		if (oldPlayer.b <= tile.collider.t && this.collider.b > tile.collider.t)
		{
			this.position.y = tile.collider.t - this.objectSize.y - offset;
			this.velocity.y = 0;
			this.appliedVerticalForce = 0;
			this.grounded = true;
		}
		else if (oldPlayer.r <= tile.collider.l && this.collider.r > tile.collider.l)
		{
			this.position.x = tile.collider.l - this.objectSize.x - offset;
			this.velocity.x = 0;
		}
		else if (oldPlayer.l >= tile.collider.r && this.collider.l < tile.collider.r)
		{
			this.position.x = tile.collider.r + offset;
			this.velocity.x = 0;
		}
		else if (oldPlayer.t >= tile.collider.b && this.collider.t < tile.collider.b)
		{
			this.position.y = tile.collider.b + offset;
			this.velocity.y = 0;
			this.appliedVerticalForce = 10;
		}
	}

}