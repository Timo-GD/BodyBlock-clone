let backgroundImage;
let player;

function preload() {
    backgroundImage = loadImage('./assets/images/background.png');
}

function setup() {
    createCanvas(800, 600);
    player = new Player(width/2, height/2, 50, 50);
}

function draw() {
    background(backgroundImage, width, height);
    player.create();
    player.movement();
}