import { Tile } from "./tile.js";
import { Vector2 } from "../framework/vector2.js";

export function parseTileMap(mapData)
{
    const { layers, width, height } = mapData;
    const tileLayer = layers.find(layer => layer.name === 'Tile Layer 1');
    const tileData = tileLayer.data;

    const array2D = [];
    for (let y = 0; y < height; y++)
    {
        const row = [];
        for (let x = 0; x < width; x++)
        {
            const index = y * width + x;
            row.push(tileData[index]);
        }
        array2D.push(row);
    }

    return array2D;
}

export function renderTileMap(p, level)
{
    console.log(level);

    const tileSize = level.tilesetManager.getDisplaySize();

    const collidableTiles = [];

    for (let y = 0; y < level.tileMap.length; y++)
    {
        for (let x = 0; x < level.tileMap[y].length; x++)
        {
            const tileIndex = level.tileMap[y][x];
            const tileX = x * tileSize;
            const tileY = y * tileSize;

            if (tileIndex !== 0)
            {
                const tileImage = level.tilesetManager.getTile(tileIndex);

                if (tileImage)
                {
                    const isSolid = level.tilesetManager.solidTiles.includes(tileIndex);

                    const tile = new Tile
                    (
                        tileIndex,
                        tileImage,
                        tileSize,
                        new Vector2(tileX, tileY),
                        isSolid
                    );

                    tile.collider.tile = tile;

                    tile.render(p);

                    if (tile.isSolid)
                        collidableTiles.push(tile.collider);
                }
            }
        }
    }

    return collidableTiles;
}