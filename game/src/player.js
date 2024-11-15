export class Player{
    constructor(x, y, objectWidth, objectHeight){
      this.x = x;
      this.y = y;
      this.objectWidth = objectWidth;
      this.objectHeight = objectHeight;
      this.velocity = 0;
      this.maxVelocity = 7;
      this.minimumVelocity = -7;
      this.grounded = false;
      this.mass = 1;
      this.gravity = 0;
      this.verticalForce = 0;
      this.apliedVerticalForce = 0;
      this.jumping = false;
      this.jumpTime = 0;
    }

    
    create(p){
        //circle(this.x, this.y, this.objectWidth, this.objectHeight);
        p.fill(255)
        p.rect(this.x, this.y - this.objectWidth, this.objectWidth, this.objectHeight);
        
    }
    
    movement(p, gravitationalConstant){

      let shouldJump = p.keyIsDown(87) || p.keyIsDown(38)

      //the velocity can not pass the maximum or minimum velocity.
      if(this.velocity >= this.maxVelocity){
        this.velocity = this.maxVelocity;
      } else if(this.velocity <= this.minimumVelocity){
        this.velocity = this.minimumVelocity;
      }

      // keycode 68 = "d", keycode 65 = "a", keycode 32 = "SPACE", keycode 87 = "w"
      if(p.keyIsDown(68)){
        //when you move whilst you were still going left you go right quicker to slow down the speed at which you were going left
        //otherwise move right at a normal rate
        //when you are in the air you also move slower
        if(this.velocity <= 0){
          if(this.grounded){
            this.velocity += 0.3;
          } else {
            this.velocity += 0.1;
          }
        } else {
          if(this.grounded){
            this.velocity += 0.75;
          } else {
            this.velocity += 0.05;
          }
        }
      
        //works the same as going right
      } else if(p.keyIsDown(65)){
        if(this.velocity >= 0){
          if(this.grounded){
            this.velocity -= 0.3;
          } else {
            this.velocity -= 0.1;
          }
        } else {
          if(this.grounded){
            this.velocity -= 0.75;
          } else {
            this.velocity -= 0.05;
          }
        }
      } else {
        //when you stop moving you will slowly slow down until you are standing still
        if(this.velocity >= 0){
            this.velocity -= 0.5;
            if(this.velocity <= 0){
                this.velocity = 0;
            }
        } else if(this.velocity <= 0){
            this.velocity += 0.5;
            if(this.velocity >= 0){
                this.velocity = 0;
            }
        }
      }

      //when you collide with the ground you are grounded, otherwise you are not
      if(this.y >= p.height/2){
        this.grounded = true;
      } else {
        this.grounded = false;
      }

      //when you press up enable jumping and start adding to the jumptime
      if(shouldJump){
        if(this.grounded == true){
          this.jumping = true;
          this.jumpTime += 0.5;
        }
      }

      //when you jump apply the force of 25, as soon as you go into the air reduce the force which is applied after jumptime is to high stop the adding forces
      if(this.jumping == true){
        if(this.jumpTime <= 1){
          this.verticalForce = 25;
          this.jumping = false;
        }
      } else if(this.verticalForce >= 0){
        this.verticalForce -= 1;
      }

      //after the jump reset the jumptime to zero (might not be necessary)
      if(this.jumping == false){
        this.jumpTime = 0;
      }

      //when grounded reset the gravity to zero
      if(this.grounded == true){
        this.gravity = 0;
      } else {
        this.gravity = this.mass * gravitationalConstant;
      }

      //add all the forces to the locations
      this.appliedVerticalForce = this.verticalForce + this.gravity
      this.x += this.velocity;
      this.y -= this.appliedVerticalForce;
      
      //teleport back when player is in the ground
      if(this.y > p.height/2){
        this.y = p.height/2;
      }

      console.log(this.grounded);
      console.log(this.verticalForce);
      console.log(this.y);
    }
  }