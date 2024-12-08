import { Vector2 } from "./vector2.js";

export class Collider
{
    constructor(position, size)
    {
        this.position = position;
        this.size = size;
        this.tile = null;
        this.updateBounds();
    }

    updateBounds()
    {
        this.aMin = new Vector2(this.position.x, this.position.y);
        this.aMax = new Vector2(this.position.x + this.size.x, this.position.y + this.size.y);

        this.t = this.position.y;               // top
        this.b = this.position.y + this.size.y; // bottom
        this.l = this.position.x;               // left
        this.r = this.position.x + this.size.x; // right
    }

    checkCollision(a, b)
    {
        a.updateBounds();
        b.updateBounds();

        if (
            a.aMax.x > b.aMin.x &&
            a.aMin.x < b.aMax.x &&
            a.aMax.y > b.aMin.y &&
            a.aMin.y < b.aMax.y
        )
        {
            return true;
        }

        return false;
    }

    draw(p, r = 0, g = 255, b = 0)
    {
        p.push();
        p.fill(r, g, b, 25);
        p.rect(this.position.x, this.position.y, this.size.x, this.size.y);
        p.pop();
    }
}