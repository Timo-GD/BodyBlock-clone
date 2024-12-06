export class HealthSystem
{
    constructor(health)
    {
        this.health = health;
        this.maxHealth = health;
    }

    kill()
    {
        this.health = 0;
    }

    heal(amount)
    {
        this.health += amount;
    }

    isDead()
    {
        return this.health <= 0;
    }

    reset()
    {
        this.health = this.maxHealth;
    }
}