export default function sketch(p)
{
    let img;

    p.preload = () =>
    {
        img = p.loadImage('assets/images/TestTileset.png');
    };

    p.setup = () =>
    {
        p.createCanvas(1200, 900);
    };

    p.draw = () =>
    {
        p.background(220);
        p.image(img, p.width/2 - img.width/2, p.height/2 - img.height/2);
    };
}