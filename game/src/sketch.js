import p5 from 'p5';
import './styles.css';

let ballPositionY = 100;
let gravity = 0.1;

const sketch = (p) =>
{
    p.setup = () =>
    {
        p.createCanvas(1000, 800);
        p.noStroke();
    };

    p.draw = () =>
    {
        p.background(150);

        p.push();
        p.fill(255, 0, 0);
        p.ellipse(500, ballPositionY, 50, 50);
        p.pop();

        ballPositionY += gravity;
        gravity += 0.1;

        if (ballPositionY + 25 > p.height)
            gravity = -gravity * 0.9;

        if (gravity > 0 && gravity < 0.1)
            gravity = 0.1;

        if (gravity < 0 && gravity > -0.1)
            gravity = -0.1;
    };
};

new p5(sketch, document.getElementById('sketch-container'));