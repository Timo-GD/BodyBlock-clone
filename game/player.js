class Player{
    constructor(x, y, objectWidth, objectHeight){
      this.x = x;
      this.y = y;
      this.startingY = 0;
      this.objectWidth = objectWidth;
      this.objectHeight = objectHeight;
      this.velocity = 0;
      this.upwardsVelocity = 0;
      this.maxVelocity = 7;
      this.minimumVelocity = -7;
      this.gravity = 0;
    }
    
    create(){
        //circle(this.x, this.y, this.objectWidth, this.objectHeight);
        fill(255)
        rect(this.x, this.y - this.objectWidth, this.objectWidth, this.objectHeight);
        console.log(this.startingY)
        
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
            this.velocity += 0.3;
        } else {
            this.velocity += 0.2;
        }
        
      } else if(keyIsDown(65)){
        if(this.velocity >= 0){
            this.velocity -= 0.3;
        } else {
            this.velocity -= 0.2;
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

      if(keyIsDown(32) || keyIsDown(87)){
        this.upwardsVelocity = 5;
      }
      if(this.y >= height/2 + 175){
        this.gravity = 0;
      } else {
        this.gravity += 0.1;
      }
      if(this.y >= height/2 + 175 - 25){
        this.y = height/2 + 175 - 25;
      }
      this.upwardsVelocity -= this.gravity;
      this.y -= this.upwardsVelocity;
      this.x += this.velocity;
    }
  }