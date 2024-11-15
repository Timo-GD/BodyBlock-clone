import { Player } from './player.js'

export default function sketch(p)
{
    let img;
    let player;
    let gravitationalConstant = -9.81;

    p.preload = () =>
    {
        img = p.loadImage('assets/images/TestTileset.png');
    };

    p.setup = () =>
    {
        p.createCanvas(1200, 900);
        player = new Player(200, 200, 50, 50);
    };

    p.draw = () =>
    {
        p.background(220);
        p.image(img, p.width/2 - img.width/2, p.height/2 - img.height/2);
        player.create(p);
        player.movement(p, gravitationalConstant);
    };
}