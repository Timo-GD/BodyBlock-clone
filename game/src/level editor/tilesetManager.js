export class TilesetManager
{
    constructor(tilesetImage, tileSize, scaleFactor)
    {
        this.tilesetImage = tilesetImage;
        this.tileSize = tileSize;
        this.scaleFactor = scaleFactor;
        this.displayTileSize = tileSize * scaleFactor;
        this.tiles = [];
        this.solidTiles =
        [
            1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
            12, 13, 14, 15, 16, 17, 18, 19, 20,
            21, 22, 23, 24, 25, 26, 27
        ];
        this.damageTiles = [6, 7, 8, 9, 22, 23,  26, 27];
        this.spawnTile = 71;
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