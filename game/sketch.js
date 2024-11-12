let backgroundImage;
let player;

function preload() {
    backgroundImage = loadImage('./assets/images/background.png');
}

function setup() {
    createCanvas(800, 600);
    rectMode(CENTER)
    player = new Player(width/2, height/2 + 175, 50, 50);
}

function draw() {
    background(backgroundImage, width, height);
    player.create();
    player.movement();
    fill(0);
    rect(width/2, height + height/4, width, height);
}