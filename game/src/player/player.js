import { PlayerMovement } from "./movement/playerMovement";

export class Player
{
    constructor(position, size)
    {
        this.position = position;
        this.size = size;
        this.setup();
    }

    setup()
    {
        this.playerMovement = new PlayerMovement(this.position, this.size);
    }

    update(p, gravitationalConstant, collidableTiles)
    {
        this.playerMovement.movement(p, gravitationalConstant, collidableTiles, p.width);
        this.draw(p);
    }

    draw(p)
    {
        p.fill(255)
		p.rect(this.position.x, this.position.y, this.size.x, this.size.y);
    }
}