import { Vector2 } from "./framework/vector2";
import { Collider } from "./framework/collider";

export class Player {
	constructor(position, objectSize) {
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
	}


	create(p) {
		p.fill(255)
		p.rect(this.position.x, this.position.y, this.objectSize.x, this.objectSize.y);
	}

	input(p) {
		let input = new Vector2(0, 0);
		//keycodes: 68 = 'd', 39 = RIGHT ARROW, 65 = 'a', 37 = LEFT ARROW, 87 = 'w', 38 = UP ARROW, 32 = SPACE
		if (p.keyIsDown(68) || p.keyIsDown(39)) {
			input.x = 1.1;
		}
		if (p.keyIsDown(65) || p.keyIsDown(37)) {
			input.x = -1.1;
		}

		if (p.keyIsDown(87) || p.keyIsDown(38) || p.keyIsDown(32)){
			input.y = 1;
		}
		if(p.keyIsDown(83) || p.keyIsDown(40)){
			input.y = -1;
		}
		
		return input;
	}

	movement(p, gravitationalConstant, collidableTiles) {

		let input = this.input(p);
		let shouldJump = input.y == 1;
		let shouldFall = input.y == -1;

		//the velocity can not pass the maximum or minimum velocity.
		if (this.velocity.x >= this.maxVelocity) {
			this.velocity.x = this.maxVelocity;
		} else if (this.velocity.x <= this.minVelocity) {
			this.velocity.x = this.minVelocity;
		}

		this.horizontalMovement(p, gravitationalConstant, input)
		this.verticcalMovement(p, shouldJump, shouldFall)
		this.isColliding(p, collidableTiles)

		//when grounded reset the gravity to zero
		if (this.grounded == true) {
			this.gravity = 0;
		} else {
			this.gravity = this.mass * gravitationalConstant;
		}

		//add all the forces to the locations
		let appliedVerticalForce = this.velocity.y + this.gravity
		this.position.x += this.velocity.x;
		this.position.y -= appliedVerticalForce;
		
	}


	verticcalMovement(p, shouldJump, shouldFall){
		//when you press up enable jumping and start adding to the jumptime
		if (shouldJump) {
			if (this.grounded == true) {
				this.jumping = true;
				this.jumpTime += 0.5;
				this.hasJumpBuffer = false;
				this.jumpBufferTimer = 0;
			} else {
				this.hasJumpBuffer = true;
				this.jumpBufferTimer = this.jumpBufferTime;
			}
		}

		if(shouldJump || this.hasJumpBuffer){
			if(this.grounded == true){
				this.jumping = true;
				this.jumpTime += 0.5
				this.hasJumpBuffer = false;
				this.jumpBufferTimer = 0;

			}
		}

		if (this.jumpBufferTimer > 0){
			this.jumpBufferTimer -= p.deltaTime / 1000;
		} else {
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

		if(shouldFall){
			if(this.grounded == false){
				this.velocity.y = -5;
			}
		}

		//when you jump apply the force of 25, as soon as you go into the air reduce the force which is applied after jumptime is to high stop the adding forces
		if (this.jumping == true) {
			if (this.jumpTime <= 1) {
				this.velocity.y = 25;
				this.jumping = false;
			}
		} else if (this.velocity.y >= 0) {
			this.velocity.y -= 1;
		}

		//after the jump reset the jumptime to zero (might not be necessary)
		if (this.jumping == false) {
			this.jumpTime = 0;
		}
	}


	horizontalMovement(p, gravitationalConstant, input){
		//Bug with the input, that when you hold up whilst moving and then let go of the left or right arrow you continue to move forward, because the input magnitude is greater than 1 because jumping makes the magnitude also 1;
		if (input.magnitude() >= 1.1) {
			//when you move whilst you were still going left you go right quicker to slow down the speed at which you were going left
			//otherwise move right at a normal rate
			//when you are in the air you also move slower
			if (this.velocity.magnitude() >= 1.1) {
				if (this.grounded) {
					this.velocity.x += this.deceleration * input.x;
				} else {
					this.velocity.x += this.airDeceleration * input.x;
				}
			} else {
				if (this.grounded) {
					this.velocity.x += this.acceleration * input.x;
				} else {
					this.velocity.x += this.airAcceleration * input.x;
				}
			}

			//console.log(this.velocity)

			//works the same as going right
		} else {
			//when you stop moving you will slowly slow down until you are standing still
			if (this.velocity.x >= 0) {
				this.velocity.x -= this.deceleration;
				if (this.velocity.x <= 0) {
					this.velocity.x = 0;
				}
			} else if (this.velocity.x <= 0) {
				this.velocity.x += this.deceleration;
				if (this.velocity.x >= 0) {
					this.velocity.x = 0;
				}
			}
		}
	}


	isColliding(p, collidableTiles){

		/*let predictedPosition = new Vector2(this.position.x + this.velocity.x, this.position.y - (this.velocity.y + this.gravity));

		let colliderSize = this.objectSize;
		let colliderPosition = predictedPosition;
		//console.log(this.position.subtract(predictedPosition));

		let collider = new Collider(colliderPosition, colliderSize);

		p.fill(0,255,0,25);
		p.rect(collider.position.x, collider.position.y, collider.size.x, collider.size.y);
		console.log(predictedPosition.y - this.position.y)
		console.log(this.position.y)
		//console.log(this.position.y - (predictedPosition.y - this.position.y))*/
		let isGrounded = false;
		let groundColliderPosition = new Vector2(this.position.x + 5, this.position.y + this.objectSize.y - 10);
		let groundColliderSize = new Vector2(this.objectSize.x - 10, 10);
		let groundCollider = new Collider(groundColliderPosition, groundColliderSize);
		let leftWallColliderPosition = new Vector2(this.position.x, this.position.y);
		let leftWallColliderSize = new Vector2(this.objectSize.x/2, this.objectSize.y - 10);
		let leftWallCollider = new Collider(leftWallColliderPosition, leftWallColliderSize);
		let rightWallColliderPosition = new Vector2(this.position.x + this.objectSize.x/2, this.position.y);
		let rightWallColliderSize = new Vector2(this.objectSize.x/2, this.objectSize.y - 10);
		let rightWallCollider = new Collider(rightWallColliderPosition, rightWallColliderSize);
		p.fill(0,255,0,90);
		p.rect(groundCollider.position.x, groundCollider.position.y, groundCollider.size.x, groundCollider.size.y);
		p.fill(255,0,0,100);
		p.rect(leftWallCollider.position.x, leftWallCollider.position.y, leftWallCollider.size.x, leftWallCollider.size.y);
		p.fill(0,0,255,100)
		p.rect(rightWallCollider.position.x, rightWallCollider.position.y, rightWallCollider.size.x, rightWallCollider.size.y)
		//console.log(this.position.x)
		for (let i = 0; i < collidableTiles.length; i++)
		{
			let tile = collidableTiles[i];

			if (tile.collider.checkCollision(tile.collider, groundCollider))
			{
				//console.log("Collision");
				if(groundCollider.position.y + groundCollider.size.y >= tile.position.y){
					this.position.y = tile.position.y - this.objectSize.y;
					isGrounded = true;
				}
				
				/*if(collider.position.y + collider.size.y >= tile.position.y){
					
					this.position.y = this.position.y - (predictedPosition.y - this.position.y);
					console.log(this.position.y)

					//p.noLoop()
					isGrounded = true;
					
					
				}
				if(collider.position.x + collider.size.x >= tile.position.x){
					this.position.x = tile.position.x - this.objectSize.x;
				}
				if(collider.position.x <= tile.position.x + tile.displaySize.x){
					this.position.x = tile.position.x + tile.displaySize.x;
				}
				// this.position.x -= predictedPosition.x*/
			}
			if(tile.collider.checkCollision(tile.collider, rightWallCollider, leftWallCollider)){
				console.log("collsion")
				
				if(rightWallCollider.position.x + rightWallCollider.size.x >= tile.position.x && this.velocity.x > 0){// && !(wallCollider.position.x <= tile.position.x + this.objectSize.x/2)){
					this.position.x = tile.position.x - this.objectSize.x - this.velocity.x;
					this.velocity.x = 0;

					console.log("collision")
				} else if(leftWallCollider.position.x <= tile.position.x + tile.displaySize && this.velocity.x < 0){// && !(wallCollider.position.x + wallCollider.size.x >= tile.position.x)){
					//console.log("check")
					this.position.x = tile.position.x + tile.displaySize - this.velocity.x;
					this.velocity.x = 0;
				}
				
			}
		}
		if(isGrounded){
			this.grounded = true;
		} else {
			this.grounded = false;
		}
	}
}