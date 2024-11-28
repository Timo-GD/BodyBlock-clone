import { Vector2 } from "../framework/vector2";

export class LevelSelector{
    constructor(position, size, tileSize, amountOfLevels){
        this.position = position;
        this.size = size;
        this.tileSize = tileSize;
        this.buttonPositions = [];
        this.previousButtonPositions = [];
        this.previousButtonSize = [];
        this.buttonSizes = [];
        this.levelSelected = -1;
        this.amountOfLevels = amountOfLevels;
        this.setup(this.tileSize, this.amountOfLevels);
    }

    setup(tileSize, amountOfLevels){
        for(let i = 0; i < amountOfLevels; i++){
            let buttonPosition = new Vector2(this.position.x + tileSize * (5 + (i * 3)), this.position.y + tileSize * (5 + (i * 3)));
            this.buttonPositions.push(buttonPosition);
            this.previousButtonPositions.push(buttonPosition);
            let buttonSize = new Vector2(tileSize * 2, tileSize * 2);
            this.buttonSizes.push(buttonSize);
            this.previousButtonSize.push(buttonSize);
        }
    }

    draw(p, levels, tileSize){
        if(this.levelSelected == -1){
            p.push();
            p.fill(255);
            p.rect(this.position.x, this.position.y, this.size.x, this.size.y);
            for(let button = 0; button < this.buttonPositions.length; button++){
                p.fill(0);
                p.rect(this.buttonPositions[button].x, this.buttonPositions[button].y, this.buttonSizes[button].x, this.buttonSizes[button].y);
            }
            p.pop();
        }
    }

    update(p, levels, tileSize){
        this.draw(p, levels, tileSize);
        this.selector(p, tileSize);
    }

    selector(p, tileSize){
        for(let i = 0; i < this.buttonPositions.length; i++){
            if(p.mouseX >= this.buttonPositions[i].x &&
                p.mouseX <= this.buttonPositions[i].x + this.buttonSizes[i].x &&
                p.mouseY >= this.buttonPositions[i].y &&
                p.mouseY <= this.buttonPositions[i].y + this.buttonSizes[i].y
            ){
                if(p.mouseIsPressed){
                    this.levelSelected = i;
                }

                // if(this.buttonSizes[i].x <= tileSize * 2.2){
                //     console.log(this.buttonSizes[i]);
                //     console.log(this.buttonPositions[i]);
                //     this.buttonSizes[i].x += 5;
                //     this.buttonSizes[i].y += 5;
                //     this.buttonPositions[i].x -= 2.5;
                //     this.buttonPositions[i].y -= 2.5;
                // }
            } //else {
                
            //     this.buttonSizes[i] = this.previousButtonSize[i];
            //     this.buttonPositions[i] = this.previousButtonSize[i];
            // }
        }
    }
}