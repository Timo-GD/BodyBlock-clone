import { PlayerMovement } from "./movement/playerMovement";

export class Player
{
    constructor(position, size)
    {
        this.position = position;
        this.Xvelocity = 0;
        this.size = size;
        this.setup();
    }

    setup()
    {
        this.playerMovement = new PlayerMovement(this.position, this.size);
    }

    update(p, gravitationalConstant, collidableTiles, playerImage)
    {
        this.Xvelocity = this.playerMovement.movement(p, gravitationalConstant, collidableTiles, p.width);
        this.draw(p, playerImage);
    }

    draw(p, playerImage)
    {
        let angle = Math.atan2(this.Xvelocity, 50);

        p.push();
        p.translate(this.position.x + this.size.x / 2, this.position.y + this.size.y / 2);
        p.rotate(angle);

        if (this.Xvelocity > 0)
        {
            p.image(playerImage, -this.size.x / 2, -this.size.y / 2, this.size.x, this.size.y);
        }
        else
        {
            p.scale(-1, 1);
            p.image(playerImage, -this.size.x / 2, -this.size.y / 2, this.size.x, this.size.y);
        }

        p.pop();
    }
}