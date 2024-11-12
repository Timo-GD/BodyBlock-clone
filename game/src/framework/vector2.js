export class Vector2
{
    constructor(x, y)
    {
        this.x = x;
        this.y = y;
    }

    add(vector)
    {
        return new Vector2(this.x + vector.x, this.y + vector.y);
    }

    subtract(vector)
    {
        return new Vector2(this.x - vector.x, this.y - vector.y);
    }

    multiply(scalar)
    {
        return new Vector2(this.x * scalar, this.y * scalar);
    }

    divide(scalar)
    {
        return new Vector2(this.x / scalar, this.y / scalar);
    }

    magnitude()
    {
        return Math.sqrt(this.x * this.x + this.y * this.y);
    }

    normalize()
    {
        return this.divide(this.magnitude());
    }

    dot(vector)
    {
        return this.x * vector.x + this.y * vector.y;
    }

    distance(vector)
    {
        return this.subtract(vector).magnitude();
    }
}