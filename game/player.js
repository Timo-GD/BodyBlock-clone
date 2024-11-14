class Player{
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
      this.gravitationalConstant = -9.81;
      this.verticalForce = 0
      this.apliedVerticalForce = 0
      this.jumping = false
      this.jumpTime = 0
    }
    
    create(){
        //circle(this.x, this.y, this.objectWidth, this.objectHeight);
        fill(255)
        rect(this.x, this.y - this.objectWidth, this.objectWidth, this.objectHeight);
        
    }
    
    movement(){
      if(this.velocity >= this.maxVelocity){
        this.velocity = this.maxVelocity;
      } else if(this.velocity <= this.minimumVelocity){
        this.velocity = this.minimumVelocity;
      }

      // keycode 68 = "d", keycode 65 = "a", keycode 32 = "SPACE", keycode 87 = "w"
      if(keyIsDown(68)){
        if(this.velocity <= 0){
          if(this.grounded){
            this.velocity += 0.3;
          } else {
            this.velocity += 0.1;
          }
        } else {
          if(this.grounded){
            this.velocity += 0.2;
          } else {
            this.velocity += 0.05;
          }
        }
        
      } else if(keyIsDown(65)){
        if(this.velocity >= 0){
          if(this.grounded){
            this.velocity -= 0.3;
          } else {
            this.velocity -= 0.1;
          }
        } else {
          if(this.grounded){
            this.velocity -= 0.2;
          } else {
            this.velocity -= 0.05;
          }
        }
      } else {
        if(this.velocity >= 0){
            this.velocity -= 0.29;
            if(this.velocity <= 0){
                this.velocity = 0;
            }
        } else if(this.velocity <= 0){
            this.velocity += 0.29;
            if(this.velocity >= 0){
                this.velocity = 0;
            }
        }
      }

      if(this.y == height/2){
        this.grounded = true
      } else {
        this.grounded = false
      }
      console.log(this.jumpTime)
      if(keyIsDown(87)){
        if(this.grounded == true){
          this.jumping = true;
          this.jumpTime += 0.5
        }
      }
      if(this.jumping == true){
        if(this.jumpTime <= 1){
          this.verticalForce = 25
          this.jumping = false
        }
      } else if(this.verticalForce >= 0){
        this.verticalForce -= 1
      }
      if(this.jumping == false){
        this.jumpTime = 0
      }
      if(this.grounded == true){
        this.gravity = 0;
      } else {
        this.gravity = this.mass * this.gravitationalConstant;
      }

      this.appliedVerticalForce = this.verticalForce + this.gravity
      this.x += this.velocity;
      this.y -= this.appliedVerticalForce
      
      if(this.grounded == false && this.y > height/2){
        this. y = height/2
      }
    }
  }