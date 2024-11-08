class Player{
    constructor(x, y, objectWidth, objectHeight){
        this.x = x;
        this.y = y;
        this.objectWidth = objectWidth;
        this.objectHeight= objectHeight;
    }

    create(){
        rect(this.x, this.y, this.objectWidth, this.objectHeight);
    }

    movement(){
        //68 = d
        if(keyIsDown(68)){
            this.x += 10;
        }
        //65 = a
        if(keyIsDown(65)){
            this.x -= 10;
        }
    }
}