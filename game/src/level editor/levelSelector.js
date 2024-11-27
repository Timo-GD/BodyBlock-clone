export class LevelSelector{
    constructor(position, size){
        this.position = position;
        this.size = size;
    }

    draw(p, levels, tileSize){
        p.push();
        p.fill(255);
        p.rect(this.position.x, this.position.y, this.size.x, this.size.y); 
        for(let i = 0; i < levels.length; i++){
            p.fill(0)
            p.rect(this.position.x + tileSize * 5, this.position.y + tileSize * 5, tileSize * 2, tileSize * 2);
        }
        p.pop();
    }

    update(p, levels, tileSize){
        this.draw(p, levels, tileSize);
    }
}