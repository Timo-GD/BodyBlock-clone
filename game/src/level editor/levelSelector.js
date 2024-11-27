import { Vector2 } from "../framework/vector2";

export class LevelSelector{
    constructor(position, size){
        this.position = position;
        this.size = size;
        this.buttonPositions = [];
        this.buttonSizes = [];
    }

    draw(p, levels, tileSize){
        p.push();
        p.fill(255);
        p.rect(this.position.x, this.position.y, this.size.x, this.size.y); 
        for(let i = 0; i < 2; i++){
            p.fill(0)
            let buttonPosition = new Vector2(this.position.x + tileSize * (5 + (i * 3)), this.position.y + tileSize * (5 + (i * 3)));
            this.buttonPositions.push(buttonPosition);
            this.buttonSizes.push(buttonPosition);
            let buttonSize = new Vector2(tileSize * 2, tileSize * 2);
            p.rect(buttonPosition.x, buttonPosition.y, buttonSize.x, buttonSize.y);
        }
        p.pop();
    }

    update(p, levels, tileSize){
        this.draw(p, levels, tileSize);
    }

    selector(){
    }
}