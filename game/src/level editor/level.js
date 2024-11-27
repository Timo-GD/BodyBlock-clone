import { Vector2 } from "../framework/vector2";

export class Level
{
    constructor(tilesetManager, tileMap, gravity)
    {
        this.tilesetManager = tilesetManager;
        this.tileMap = tileMap;
        this.gravity = gravity;
        this.collidableTiles = null;
    }

    findTile(tileId)
    {
        for (let y = 0; y < this.tileMap.length; y++)
        {
            for (let x = 0; x < this.tileMap[y].length; x++)
            {
                if (this.tileMap[y][x] === tileId)
                    return { x, y };
            }
        }
        return null;
    }
}