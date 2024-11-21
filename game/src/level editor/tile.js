import { Vector2 } from "../framework/vector2.js";
import { Collider } from "../framework/collider.js";

export class Tile
{
    constructor(tileIndex, tileImage, displaySize, position, isSolid)
    {
        this.tileIndex = tileIndex;
        this.tileImage = tileImage;
        this.displaySize = displaySize;
        this.position = position;
        this.isSolid = isSolid;
        this.collider = new Collider(position, new Vector2(displaySize, displaySize));
    }

    render(p)
    {
        p.image(this.tileImage, this.position.x, this.position.y);

        if (this.isSolid)
        {
            //this.collider.draw(p);
        }
    }
}