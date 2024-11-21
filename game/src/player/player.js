import { PlayerMovement } from "./movement/playerMovement";

export class Player
{
    constructor(position, size, displaySize)
    {
        this.position = position;
        this.Xvelocity = 0;
        this.size = size;
        this.displaySize = displaySize;
        this.lastDirection = 1; // 1 for right, -1 for left
        this.setup();
    }

    setup()
    {
        this.playerMovement = new PlayerMovement(this.position, this.size);
    }

    update(p, gravitationalConstant, collidableTiles, playerImage)
    {
        this.Xvelocity = this.playerMovement.movement(p, gravitationalConstant, collidableTiles, p.width);

        if (this.Xvelocity > 0)
            this.lastDirection = 1;
        else if (this.Xvelocity < 0)
            this.lastDirection = -1;

        this.draw(p, playerImage);
    }

    draw(p, playerImage)
    {
        let angle = Math.atan2(this.Xvelocity, 35);
        p.push();
        p.translate(this.position.x + this.size.x / 2, this.position.y + this.size.y / 2);
        p.rotate(angle);

        if (this.lastDirection < 0)
            p.scale(-1, 1);

        p.image(playerImage, -this.displaySize.x / 2, -this.displaySize.y / 2, this.displaySize.x, this.displaySize.y);

        p.pop();
    }
}