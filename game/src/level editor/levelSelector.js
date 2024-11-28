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
        for(let width = 0; width < 2; width++){
            for(let height = 0; height < 3; height++){
                let buttonPosition = new Vector2(this.position.x + tileSize * (5 + (height * 15)), this.position.y + tileSize * (5 + (width * 15 + 2)));
                this.buttonPositions.push(buttonPosition);
                this.previousButtonPositions.push(buttonPosition);
                let buttonSize = new Vector2(tileSize * 7.5, tileSize * 7.5);
                this.buttonSizes.push(buttonSize);
                this.previousButtonSize.push(buttonSize);
            }
        }
    }

    draw(p, levels){
        if(this.levelSelected == -1){
            p.push();
            p.fill(255);
            //p.rect(this.position.x, this.position.y, this.size.x, this.size.y);
            for(let button = 0; button < this.buttonPositions.length; button++){

                if (levels[button] == null)
                    return;

                p.fill(0);
                p.rect(this.buttonPositions[button].x, this.buttonPositions[button].y, this.buttonSizes[button].x, this.buttonSizes[button].y);
                p.fill(255);
                p.textSize(100);
                p.textAlign(p.CENTER);
                p.text(button + 1, this.buttonPositions[button].x, this.buttonPositions[button].y + this.buttonSizes[button].y/8, this.buttonSizes[button].x, this.buttonSizes[button].y);
            }
            p.pop();
        }
    }

    update(p, levels){
        this.draw(p, levels);
        this.selector(p);
    }

    selector(p){

        if (p.keyIsDown(27))
            this.levelSelected = -1;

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