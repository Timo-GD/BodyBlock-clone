import { Vector2 } from "./framework/vector2";
import { Collider } from "./framework/collider";

export class Player
{
	constructor(position, objectSize)
	{
		this.position = position;
		this.velocity = new Vector2(0, 0);
		this.acceleration = 0.75;
		this.deceleration = 0.5;
		this.airAcceleration = 0.5;
		this.airDeceleration = 0.35;
		this.objectSize = objectSize;
		this.maxVelocity = 7;
		this.minVelocity = -7;
		this.grounded = false;
		this.mass = 1;
		this.gravity = 0;
		this.jumping = false;
		this.jumpTime = 0;
		//this.isJumpBuffering = false;
		this.jumpBufferTime = .2;
		this.jumpBufferTimer = 0;
		this.hasJumpBuffer = false;

		this.appliedVerticalForce = 0;

		this.collider = new Collider(position, objectSize);
	}


	create(p)
	{
		p.fill(255)
		p.rect(this.position.x, this.position.y, this.objectSize.x, this.objectSize.y);
	}

	input(p)
	{
		let input = new Vector2(0, 0);
		//keycodes: 68 = 'd', 39 = RIGHT ARROW, 65 = 'a', 37 = LEFT ARROW, 87 = 'w', 38 = UP ARROW, 32 = SPACE
		if (p.keyIsDown(68) || p.keyIsDown(39))
		{
			input.x = 1.1;
		}
		if (p.keyIsDown(65) || p.keyIsDown(37))
		{
			input.x = -1.1;
		}

		if (p.keyIsDown(87) || p.keyIsDown(38) || p.keyIsDown(32))
		{
			input.y = 1;
		}
		if (p.keyIsDown(83) || p.keyIsDown(40))
		{
			input.y = -1;
		}

		return input;
	}

	movement(p, gravitationalConstant, collidableTiles)
	{

		let input = this.input(p);
		let shouldJump = input.y == 1;
		let shouldFall = input.y == -1;

		//the velocity can not pass the maximum or minimum velocity.
		if (this.velocity.x >= this.maxVelocity)
		{
			this.velocity.x = this.maxVelocity;
		} else if (this.velocity.x <= this.minVelocity)
		{
			this.velocity.x = this.minVelocity;
		}

		this.horizontalMovement(p, gravitationalConstant, input)
		this.verticcalMovement(p, shouldJump, shouldFall)
		this.isColliding(p, collidableTiles)

		//when grounded reset the gravity to zero
		if (this.grounded == true)
		{
			this.gravity = 0;
		} else
		{
			this.gravity = this.mass * gravitationalConstant;
		}

		//add all the forces to the locations
		this.velocity.y = this.appliedVerticalForce + this.gravity
		this.position.x += this.velocity.x;
		this.position.y -= this.velocity.y;

	}


	verticcalMovement(p, shouldJump, shouldFall)
	{
		//when you press up enable jumping and start adding to the jumptime
		if (shouldJump)
		{
			if (this.grounded == true)
			{
				this.jumping = true;
				this.jumpTime += 0.5;
				this.hasJumpBuffer = false;
				this.jumpBufferTimer = 0;
			} else
			{
				this.hasJumpBuffer = true;
				this.jumpBufferTimer = this.jumpBufferTime;
			}
		}

		if (shouldJump || this.hasJumpBuffer)
		{
			if (this.grounded == true)
			{
				this.jumping = true;
				this.jumpTime += 0.5
				this.hasJumpBuffer = false;
				this.jumpBufferTimer = 0;

			}
		}

		if (this.jumpBufferTimer > 0)
		{
			this.jumpBufferTimer -= p.deltaTime / 1000;
		} else
		{
			this.hasJumpBuffer = false;
			this.jumpBufferTimer = 0;

		}

		/*if(this.isJumpBuffering){
			if(p.height/2 - this.position.y <= 100){
				if(this.velocity.y < 1){
					this.bufferTimer = p.millis();

				}
				if(this.grounded == true){
					this.jumpTime = true;
					this.jumpTime += 0.5;
					this.isJumpBuffering = false;
				}
			}
		}*/
		//console.log(this.isJumpBuffering);
		// console.log(this.jumpBufferTimer);
		//console.log(p.height/2 - this.position.y)

		if (shouldFall)
		{
			if (this.grounded == false)
			{
				this.appliedVerticalForce = -5;
			}
		}

		//when you jump apply the force of 25, as soon as you go into the air reduce the force which is applied after jumptime is to high stop the adding forces
		if (this.jumping == true)
		{
			if (this.jumpTime <= 1)
			{
				this.appliedVerticalForce = 25;
				this.jumping = false;
			}
		} else if (this.appliedVerticalForce >= 0)
		{
			this.appliedVerticalForce -= 1;
		}

		//after the jump reset the jumptime to zero (might not be necessary)
		if (this.jumping == false)
		{
			this.jumpTime = 0;
		}
	}


	horizontalMovement(p, gravitationalConstant, input)
	{
		//Bug with the input, that when you hold up whilst moving and then let go of the left or right arrow you continue to move forward, because the input magnitude is greater than 1 because jumping makes the magnitude also 1;
		if (input.magnitude() >= 1.1)
		{
			//when you move whilst you were still going left you go right quicker to slow down the speed at which you were going left
			//otherwise move right at a normal rate
			//when you are in the air you also move slower
			if (this.velocity.magnitude() >= 1.1)
			{
				if (this.grounded)
				{
					this.velocity.x += this.deceleration * input.x;
				} else
				{
					this.velocity.x += this.airDeceleration * input.x;
				}
			} else
			{
				if (this.grounded)
				{
					this.velocity.x += this.acceleration * input.x;
				} else
				{
					this.velocity.x += this.airAcceleration * input.x;
				}
			}

			//console.log(this.velocity)

			//works the same as going right
		} else
		{
			//when you stop moving you will slowly slow down until you are standing still
			if (this.velocity.x >= 0)
			{
				this.velocity.x -= this.deceleration;
				if (this.velocity.x <= 0)
				{
					this.velocity.x = 0;
				}
			} else if (this.velocity.x <= 0)
			{
				this.velocity.x += this.deceleration;
				if (this.velocity.x >= 0)
				{
					this.velocity.x = 0;
				}
			}
		}
	}


	isColliding(p, collidableTiles)
	{
		this.grounded = false;

		let newPlayerPosition = this.position.add(new Vector2(this.velocity.x, -this.velocity.y));
		let newPlayerCollider = new Collider(new Vector2(newPlayerPosition.x + 5, newPlayerPosition.y), new Vector2(this.objectSize.x - 10, this.objectSize.y));

		let newPlayerWallCollider = new Collider(new Vector2(newPlayerPosition.x, newPlayerPosition.y + this.objectSize.y/4), new Vector2(this.objectSize.x, this.objectSize.y/2));

		newPlayerCollider.draw(p);
		newPlayerWallCollider.draw(p);

		for (let i = 0; i < collidableTiles.length; i++)
		{
			let tile = collidableTiles[i];

			if (newPlayerCollider.checkCollision(newPlayerCollider, tile.collider))
			{
				// vert
				if (this.velocity.y < 0)
				{
					this.position.y = tile.position.y - this.objectSize.y;
					this.velocity.y = 0;
					this.grounded = true;

					tile.collider.draw(p);

					console.log("colliding downwards");
				}
				else if (this.velocity.y > 0)
				{
					this.position.y = tile.position.y + tile.displaySize;
					this.velocity.y = this.velocity.y * 0.9;

					tile.collider.draw(p);


					console.log("colliding upwards");
				}
			}

			if (newPlayerWallCollider.checkCollision(newPlayerWallCollider, tile.collider))
			{
				// hor
				if (this.velocity.x > 0)
				{
					this.position.x = tile.position.x - this.objectSize.x;
					this.velocity.x = 0;

					tile.collider.draw(p);


					console.log("colliding right");
				}
				else if (this.velocity.x < 0)
				{
					this.position.x = tile.position.x + tile.displaySize;
					this.velocity.x = 0;

					tile.collider.draw(p);

					console.log("colliding left");

				}
			}
		}
	}
}