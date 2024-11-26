import { PlayerMovement } from "./movement/playerMovement";
import { Vector2 } from "../framework/vector2";
import { HealthSystem } from "./healthSystem";

export class Player
{
    constructor(position, size, displaySize)
    {
        this.position = position;
        this.velocity = new Vector2(0, 0);
        this.size = size;
        this.displaySize = displaySize;
        this.lastDirection = 1;
        this.setup();
    }

    setup()
    {
        this.playerMovement = new PlayerMovement(this.position, this.size);
        this.healthSystem = new HealthSystem(100);
    }

    update(p, gravitationalConstant, collidableTiles, playerImage, tilesetManager)
    {
        if (!this.healthSystem.isDead())
            this.velocity = this.playerMovement.movement(p, gravitationalConstant, collidableTiles, p.width);

        if (this.velocity.x > 0)
            this.lastDirection = 1;
        else if (this.velocity.x < 0)
            this.lastDirection = -1;

        let collisionTiles = this.playerMovement.collisionTiles;

        for (let i = 0; i < collisionTiles.length; i++)
        {
            if (tilesetManager.damageTiles.includes(collisionTiles[i].tileIndex))
            {
                this.velocity.y = 0;
                this.position = new Vector2(this.position.x, collisionTiles[i].position.y - (this.size.y/2));
                this.healthSystem.kill();
            }
        }

        this.draw(p, playerImage);
    }

    draw(p, playerImage)
    {
        let angle = Math.atan2(this.velocity.x, 35);

        p.push();
        p.translate(this.position.x + this.size.x / 2, this.position.y + this.size.y / 2);
        p.rotate(angle);

        if (this.lastDirection < 0)
            p.scale(-1, 1);

        p.image(playerImage, -this.displaySize.x / 2, -this.displaySize.y / 2, this.displaySize.x, this.displaySize.y);

        p.pop();
    }
}