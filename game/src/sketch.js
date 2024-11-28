import { Player } from './player/player.js';
import { Vector2 } from './framework/vector2.js';
import { TilesetManager } from './level editor/tilesetManager.js';
import { parseTileMap, renderTileMap } from './level editor/tileMapParser.js';
import { PlayerBody } from './player/playerBody.js';
import { Level } from './level editor/level.js';
import { LevelSelector } from './level editor/levelSelector.js';

export default function sketch(p)
{
    let img;
    let player;
    let playerBody;
    let playerImage;
    let deadPlayerImage;
    let playerArmImage;
    let backgroundImage;
    let gravitationalConstant = -9.81;
    let tileset;
    let tilesetManager;
    let tileMap;
    let level01;
    let level02;

    let level;
    let levelSelector;
    let levels = [];

    const ORIGINAL_TILE_SIZE = 32;
    const SCALE_FACTOR = 0.75;
    const DISPLAY_TILE_SIZE = ORIGINAL_TILE_SIZE * SCALE_FACTOR;
    const PLAYER_SIZE = new Vector2(DISPLAY_TILE_SIZE * 2, DISPLAY_TILE_SIZE * 2);

    p.preload = () =>
    {
        tileset = p.loadImage('assets/images/BasicTileset.png');
        level01 = p.loadJSON('assets/levels/bb-01.json');
        level02 = p.loadJSON('assets/levels/bb-02.json');
        playerImage = p.loadImage('assets/images/player.png');
        deadPlayerImage = p.loadImage('assets/images/playerDead.png');
        backgroundImage = p.loadImage('assets/images/background.png');
        playerArmImage = p.loadImage('assets/images/playerArm.png');
    };

    p.setup = () =>
    {
        const canvasWidth = level01.width * DISPLAY_TILE_SIZE;
        const canvasHeight = level01.height * DISPLAY_TILE_SIZE;
        p.createCanvas(canvasWidth, canvasHeight);

        tilesetManager = new TilesetManager(tileset, ORIGINAL_TILE_SIZE, SCALE_FACTOR);
        tileMap = parseTileMap(level01);

        level = new Level(tilesetManager, tileMap, gravitationalConstant);
        levels.push(level);
        levelSelector = new LevelSelector(new Vector2(0, 0), new Vector2(canvasWidth, canvasHeight), DISPLAY_TILE_SIZE, levels.length);

        let size = new Vector2(DISPLAY_TILE_SIZE * 1.35, DISPLAY_TILE_SIZE * 1.9);

        let spawnLocation = level.findTile(level.tilesetManager.spawnTile);

        spawnLocation.x *= level.tilesetManager.displayTileSize;
        spawnLocation.y *= level.tilesetManager.displayTileSize;
        spawnLocation.y -= size.y;

        player = new Player(spawnLocation, size, PLAYER_SIZE);

        p.noSmooth();
        p.frameRate(58);
    };

    p.draw = () =>
    {
        p.background(backgroundImage);
        if(levelSelector.levelSelected != -1){
            level.collidableTiles = renderTileMap(p, level);
            player.update(p, level, playerImage, deadPlayerImage, playerArmImage);
        }
        

        levelSelector.update(p, levels, DISPLAY_TILE_SIZE);

    };
}