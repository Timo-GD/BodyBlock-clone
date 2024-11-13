class Player{
    constructor(x, y, objectWidth, objectHeight){
      this.x = x;
      this.y = y;
      this.objectWidth = objectWidth;
      this.objectHeight = objectHeight;
      this.velocity = 0;
      this.upwardsVelocity = 0;
      this.maxVelocity = 7;
      this.minimumVelocity = -7;
      this.gravity = 0;
      this.grounded = false;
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

      if(this.y == height - height/4 + this.objectHeight/2){
        this.grounded = true;
      } else {
        this.grounded = false;
      }

        if(keyIsDown(32) || keyIsDown(87)){
          if(this.grounded == true){
            this.upwardsVelocity = -9;
        } 
      }
      if(this.upwardsVelocity >= 0 && this.grounded == false){
        this.gravity = 0.4;
      } else {
        if(this.upwardsVelocity < 0){
          if(this.gravity < 0.2){
            this.gravity += 0.04;
          } else if(this.gravity >= 0.14) {
            this.gravity = 0.14;
        }
      }
    }
      console.log("gravity  " + this.gravity);
      console.log("this.y   " + this.y);
        if(this.y > height - height/4 + this.objectHeight/2){
          this.y = height - height/4 + this.objectHeight/2;
        } else if(this.grounded == false && this.y < height - height/4 + this.objectHeight/2) {
          this.upwardsVelocity += this.gravity;
        }
      this.y += this.upwardsVelocity;
      this.x += this.velocity;
    }
  }