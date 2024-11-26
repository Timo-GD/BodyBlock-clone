import { PlayerMovement } from "./movement/playerMovement";
import { Vector2 } from "../framework/vector2";
import { HealthSystem } from "./healthSystem";
import { PlayerBody } from "./playerBody";
import { Collider } from "../framework/collider";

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
        this.playerBodies = [];
    }

    setup()
    {
        this.playerMovement = new PlayerMovement(this.position, this.size);
        this.healthSystem = new HealthSystem(100);
    }

    update(p, gravitationalConstant, collidableTiles, playerImage, tilesetManager, deadPlayerImage)
    {
        for (let i = 0; i < this.playerBodies.length; i++)
        {
            this.playerBodies[i].collider.tile = "body";
            collidableTiles.push(this.playerBodies[i].collider);
        }

        let collider = new Collider(new Vector2(this.position.x, this.position.y + 3), new Vector2(this.displaySize.x/2, this.displaySize.y));
        collider.tile = "player";
        collidableTiles.push(collider);
        

        this.updatePlayerBodies(p, gravitationalConstant, collidableTiles, deadPlayerImage);
        this.playerMovement.movement(p, gravitationalConstant, collidableTiles, p.width);


        this.position = this.playerMovement.position;
        this.velocity = this.playerMovement.velocity;

        if (this.velocity.x > 0)
            this.lastDirection = 1;
        else if (this.velocity.x < 0)
            this.lastDirection = -1;

        let collisionTiles = this.playerMovement.collisionTiles;
        for (let i = 0; i < collisionTiles.length; i++)
        {
            if (collisionTiles[i].tile == "body")
            {
                for (let j = 0; j < this.playerBodies.length; j++)
                {
                    if (collisionTiles[i].position == this.playerBodies[j].position)
                    {
                        if (this.position.y + this.displaySize.y / 2 >= this.playerBodies[j].position.y)
                            this.playerBodies[j].horizontalMovement(this.playerMovement.velocity.x);
                    }
                }
            }

            if (tilesetManager.damageTiles.includes(collisionTiles[i].tile.tileIndex))
            {
                let playerBodyOffset = new Vector2(collisionTiles[i].tile.position.x > this.position.x ? this.playerMovement.velocity.x : -this.playerMovement.velocity.x, collisionTiles[i].tile.position.y > this.position.y + this.displaySize.y / 2 ? collisionTiles[i].tile.displaySize - 1 : -1);
                this.playerMovement.setPosition(new Vector2(500, 500));
                console.log(playerBodyOffset);
                let playerBody = new PlayerBody(new Vector2(this.position.x + playerBodyOffset.x, this.position.y + playerBodyOffset.y), this.size, this.lastDirection);
                this.playerBodies.push(playerBody);
            }
        }

        this.draw(p, playerImage);
    }

    updatePlayerBodies(p, gravitationalConstant, collidableTiles, deadPlayerImage)
    {
        for (let i = 0; i < this.playerBodies.length; i++)
        {
            this.playerBodies[i].update(p, gravitationalConstant, collidableTiles);
            this.playerBodies[i].draw(p, deadPlayerImage, this.displaySize);

        }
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