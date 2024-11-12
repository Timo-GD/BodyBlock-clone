import p5 from 'p5';

export function parseTileMap(jsonString)
{
    const mapData = JSON.parse(jsonString);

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

export function renderTileMap(p, tileMap, tileSize)
{
    for (let y = 0; y < tileMap.length; y++)
    {
        for (let x = 0; x < tileMap[y].length; x++)
        {
            const tileIndex = tileMap[y][x];
            const tileX = x * tileSize;
            const tileY = y * tileSize;

            const color = 'rgb(255, 255, 255)';

            if (tileIndex === 1)
            {
                p.fill('rgb(255, 0, 0)');
            }
            else if (tileIndex === 2)
            {
                p.fill('rgb(0, 255, 0)');
            }
            else if (tileIndex === 3)
            {
                p.fill('rgb(0, 0, 255)');
            }
            else
            {
                p.fill(color);
            }

            p.rect(tileX, tileY, tileSize, tileSize);

            // const tile = tileSet.get(tileIndex);
            // p.image(tile, tileX, tileY);
        }
    }
}