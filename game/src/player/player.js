import { PlayerMovement } from "./movement/playerMovement";
import { Vector2 } from "../framework/vector2";
import { HealthSystem } from "./healthSystem";
import { PlayerBody } from "./playerBody";
import { Collider } from "../framework/collider";
import { LevelSelector } from "../level editor/levelSelector";
import { updatePlayerData, updatePlayerLevelDeath } from "../framework/apiManager";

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
        this.playerName;
    }

    setup()
    {
        this.playerMovement = new PlayerMovement(this.position, this.size);
        this.healthSystem = new HealthSystem(100);
    }

    update(p, level, playerImage, deadPlayerImage, playerArmImage, skullImage, levelSelector, nextLevel)
    {
        for (let i = 0; i < this.playerBodies.length; i++)
        {
            this.playerBodies[i].collider.tile = "body";
            level.collidableTiles.push(this.playerBodies[i].collider);
        }

        this.updatePlayerBodies(p, level, deadPlayerImage);
        this.playerMovement.movement(p, level);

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

            if (level.tilesetManager.damageTiles.includes(collisionTiles[i].tile.tileIndex))
            {
                let playerBodyOffset = new Vector2
                (
                    collisionTiles[i].tile.position.x > this.position.x ? this.playerMovement.velocity.x : -this.playerMovement.velocity.x,
                    collisionTiles[i].tile.position.y > this.position.y + this.displaySize.y / 2 ? collisionTiles[i].tile.displaySize - 1 : -1
                );

                let playerBody = new PlayerBody
                (
                    new Vector2(this.position.x + playerBodyOffset.x, this.position.y + playerBodyOffset.y),
                    this.size,
                    this.lastDirection
                );

                this.playerBodies.push(playerBody);

                this.spawnPlayer(level);

            }
        }

        if (this.position.x < 0)
        {
            this.position.x = 0;
            this.velocity.x = 0;
        }
        else if (this.position.x + this.size.x > p.width)
        {
            updatePlayerLevelDeath(this.playerName, levelSelector.levelSelected + 1, this.playerBodies.length);

            this.playerBodies = [];

            if(nextLevel != null)
                levelSelector.levelSelected += 1;

            this.spawnPlayer(level);
        }

        if (this.position.y > p.height)
        {
            this.spawnPlayer(level);
        }

        this.deathCount(p, skullImage);
        this.draw(p, playerImage, playerArmImage);
        this.restart(p, level);
    }

    deathCount(p, skullImage){
        p.push();
        p.textSize(30)
        p.textAlign(p.CENTER);
        p.image(skullImage, p.width - 90, 51);
        p.text(this.playerBodies.length, p.width - 30, 80);
        p.pop();
    }

    restart(p, level){
        if(p.keyIsDown(82)){
            this.spawnPlayer(level);
            this.playerBodies = [];
        }
    }

    spawnPlayer(level){
        let spawnLocation = level.findTile(level.tilesetManager.spawnTile);

            spawnLocation.x *= level.tilesetManager.displayTileSize;
            spawnLocation.y *= level.tilesetManager.displayTileSize;
            spawnLocation.y -= this.size.y;

            this.position = spawnLocation;
            this.playerMovement.setPosition(spawnLocation);
    }

    updatePlayerBodies(p, level, deadPlayerImage)
    {
        for (let i = 0; i < this.playerBodies.length; i++)
        {
            this.playerBodies[i].update(p, level.gravity, level.collidableTiles);
            this.playerBodies[i].draw(p, deadPlayerImage, this.displaySize);
        }
    }

    draw(p, playerImage, playerArmImage)
    {
        let angle = Math.atan2(this.velocity.x, 35);
        let Armangle = Math.atan2(this.velocity.x, 15);

        p.push();
        p.translate(this.position.x + this.size.x / 2, this.position.y + this.size.y / 2);
        p.rotate(angle);
        if (this.lastDirection < 0)
            p.scale(-1, 1);
        p.image(playerImage, -this.displaySize.x / 2, -this.displaySize.y / 2, this.displaySize.x, this.displaySize.y);
        p.pop();

        p.push();
        p.translate(this.position.x + this.size.x / 2, this.position.y + this.size.y / 2);
        p.rotate(Armangle);

        let yScale = this.velocity.y < 0 ? 1 : -1;
        let xScale = this.lastDirection < 0 ? -1 : 1;
        p.scale(xScale, yScale);
        p.image(playerArmImage, -this.displaySize.x / 2, -this.displaySize.y / 2, this.displaySize.x, this.displaySize.y);
        p.pop();
    }
}