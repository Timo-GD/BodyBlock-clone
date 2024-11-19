import { Vector2 } from "./vector2.js";

export class Collider
{
    constructor(position, size)
    {
        this.position = position;
        this.size = size;
        this.updateBounds();
    }

    updateBounds()
    {
        this.aMin = new Vector2(this.position.x, this.position.y);
        this.aMax = new Vector2(this.position.x + this.size.x, this.position.y);
        this.bMin = new Vector2(this.position.x, this.position.y + this.size.y);
        this.bMax = new Vector2(this.position.x + this.size.x, this.position.y + this.size.y);
    }

    checkCollision(a, b)
    {
        a.updateBounds();
        b.updateBounds();

        if (a.aMax.x < b.aMin.x || a.aMin.x > b.aMax.x)
            return false;
        if (a.aMax.y < b.aMin.y || a.aMin.y > b.bMax.y)
            return false;
        return true;
    }
}