import { Vector2 } from "../framework/vector2";

export class LevelSelector{
    constructor(position, size, tileSize, amountOfLevels){
        this.position = position;
        this.size = size;
        this.tileSize = tileSize;
        this.buttonPositions = [];
        this.buttonSize = 0;
        this.levelSelected = -1;
        this.amountOfLevels = amountOfLevels;
        this.setup(this.tileSize, this.amountOfLevels);
    }

    setup(tileSize, amountOfLevels){
        for(let width = 0; width < 2; width++){
            for(let height = 0; height < 3; height++){
                let buttonPosition = new Vector2(this.position.x + tileSize * (5 + (height * 15)), this.position.y + tileSize * (5 + (width * 15 + 2)));
                this.buttonPositions.push(buttonPosition);
                this.buttonSize = new Vector2(tileSize * 7.5, tileSize * 7.5);
            }
        }
    }

    draw(p, levels, levelButtonImage){
        if(this.levelSelected == -1){
            p.push();
            p.fill(255);
            //p.rect(this.position.x, this.position.y, this.size.x, this.size.y);
            for(let button = 0; button < this.buttonPositions.length; button++){

                if (levels[button] == null)
                    return;

                p.fill(0);
                p.image(levelButtonImage, this.buttonPositions[button].x, this.buttonPositions[button].y, this.buttonSize.x, this.buttonSize.y);
                p.fill(255);
                p.textSize(100);
                p.textAlign(p.CENTER);
                p.text(button + 1, this.buttonPositions[button].x, this.buttonPositions[button].y + this.buttonSize.y/8, this.buttonSize.x, this.buttonSize.y);
            }
            p.pop();
        }
    }

    update(p, levels, levelButtonImage, player){
        this.draw(p, levels, levelButtonImage);
        if (p.keyIsDown(27))
            this.levelSelected = -1;
        
        if(this.levelSelected == -1){
            player.playerBodies = [];
            this.selector(p, levels, player);
        }
    }

    selector(p, levels, player){

       
        for(let i = 0; i < this.buttonPositions.length; i++){
            if(p.mouseX >= this.buttonPositions[i].x &&
                p.mouseX <= this.buttonPositions[i].x + this.buttonSize.x &&
                p.mouseY >= this.buttonPositions[i].y &&
                p.mouseY <= this.buttonPositions[i].y + this.buttonSize.y
            ){
                if(p.mouseIsPressed){
                    if(levels[i] == null){
                        return;
                    }
                    player.spawnPlayer(levels[i])
                    this.levelSelected = i;
                    
                } 
            } 
        }
    }
}