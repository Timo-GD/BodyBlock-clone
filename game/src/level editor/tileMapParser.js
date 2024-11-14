export class TilesetManager
{
    constructor(tilesetImage, tileSize, scaleFactor)
    {
        this.tilesetImage = tilesetImage;
        this.tileSize = tileSize;
        this.scaleFactor = scaleFactor;
        this.displayTileSize = tileSize * scaleFactor;
        this.tiles = [];
        this.sliceTileset();
    }

    sliceTileset()
    {
        const tilesAcross = Math.floor(this.tilesetImage.width / this.tileSize);
        const tilesDown = Math.floor(this.tilesetImage.height / this.tileSize);

        let tileIndex = 1;

        for (let y = 0; y < tilesDown; y++)
        {
            for (let x = 0; x < tilesAcross; x++)
            {
                const tileGraphic = this.tilesetImage.get
                (
                    x * this.tileSize,
                    y * this.tileSize,
                    this.tileSize,
                    this.tileSize
                );

                tileGraphic.resize(this.displayTileSize, this.displayTileSize);
                this.tiles[tileIndex] = tileGraphic;
                tileIndex++;
            }
        }
    }

    getTile(index)
    {
        return this.tiles[index];
    }

    getDisplaySize()
    {
        return this.displayTileSize;
    }
}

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

export function renderTileMap(p, tileMap, tilesetManager)
{
    const tileSize = tilesetManager.getDisplaySize();

    for (let y = 0; y < tileMap.length; y++)
    {
        for (let x = 0; x < tileMap[y].length; x++)
        {
            const tileIndex = tileMap[y][x];
            const tileX = x * tileSize;
            const tileY = y * tileSize;

            if (tileIndex !== 0)
            {
                const tile = tilesetManager.getTile(tileIndex);
                if (tile)
                {
                    p.image(tile, tileX, tileY);
                }
            }
        }
    }
}