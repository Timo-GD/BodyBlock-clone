class Player{
    constructor(x, y, objectWidth, objectHeight){
      this.x = x;
      this.y = y;
      this.objectWidth = objectWidth;
      this.objectHeight = objectHeight;
      this.velocity = 0;
      this.maxVelocity = 7;
      this.minimumVelocity = -7;
    }
    
    create(){
      rect(this.x, this.y, this.objectWidth, this.objectHeight);
      console.log(this.velocity);
    }
    
    movement(){
      if(this.velocity >= this.maxVelocity){
        this.velocity = this.maxVelocity;
      } else if(this.velocity <= this.minimumVelocity){
        this.velocity = this.minimumVelocity;
      }
      if(keyIsDown(68)){
        if(this.velocity <= 0){
            this.velocity += 0.3;
        } else {
            this.velocity += 0.1;
        }
        
      } else if(keyIsDown(65)){
        if(this.velocity >= 0){
            this.velocity -= 0.3;
        } else {
            this.velocity -= 0.1;
        }
      } else {
        if(this.velocity >= 0){
            this.velocity -= 0.2;
            if(this.velocity <= 0){
                this.velocity = 0;
            }
        } else if(this.velocity <= 0){
            this.velocity += 0.2;
            if(this.velocity >= 0){
                this.velocity = 0;
            }
        }
      }
      
      this.x += this.velocity;
    }
  }