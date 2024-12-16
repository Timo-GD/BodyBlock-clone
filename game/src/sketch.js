import { Player } from './player/player.js';
import { Vector2 } from './framework/vector2.js';
import { TilesetManager } from './level editor/tilesetManager.js';
import { parseTileMap, renderTileMap } from './level editor/tileMapParser.js';
import { PlayerBody } from './player/playerBody.js';
import { Level } from './level editor/level.js';
import { LevelSelector } from './level editor/levelSelector.js';
import { LoadLevelMaps, LoadLevels } from './level/levelLoader.js';
import { setupDatabaseConnection, getPlayerData, updatePlayerData } from './framework/apiManager.js';

export default function sketch(p)
{
    let player;
    let playerImage;
    let deadPlayerImage;
    let playerArmImage;
    let backgroundImage;
    let skullImage;
    let levelButtonImage;
    let font;
    let gravitationalConstant = -9.81;
    let tileset;
    let tilesetManager;
    let gameisPaused = false;

    let levelSelector;
    let levels = [];
    let levelMaps = [];

    const ORIGINAL_TILE_SIZE = 32;
    const SCALE_FACTOR = 0.75;
    const DISPLAY_TILE_SIZE = ORIGINAL_TILE_SIZE * SCALE_FACTOR;
    const PLAYER_SIZE = new Vector2(DISPLAY_TILE_SIZE * 2, DISPLAY_TILE_SIZE * 2);

    p.preload = () =>
    {
        tileset = p.loadImage('assets/images/BasicTileset.png');
        playerImage = p.loadImage('assets/images/player.png');
        deadPlayerImage = p.loadImage('assets/images/playerDead.png');
        backgroundImage = p.loadImage('assets/images/background.png');
        playerArmImage = p.loadImage('assets/images/playerArm.png');
        levelButtonImage = p.loadImage('assets/images/levelButton.png');
        skullImage = p.loadImage('assets/images/skull.png');
        font = p.loadFont('assets/fonts/dogica.ttf');

        levelMaps = LoadLevelMaps(p, 2);
    };

    p.setup = () =>
    {
        tilesetManager = new TilesetManager(tileset, ORIGINAL_TILE_SIZE, SCALE_FACTOR);
        levels = LoadLevels(p, levelMaps, tilesetManager, gravitationalConstant);

        const canvasWidth = 48 * DISPLAY_TILE_SIZE;
        const canvasHeight = 36 * DISPLAY_TILE_SIZE;
        p.createCanvas(canvasWidth, canvasHeight);

        p.textFont(font);

        levelSelector = new LevelSelector(new Vector2(0, 0), new Vector2(canvasWidth, canvasHeight), canvasWidth, canvasHeight);

        let size = new Vector2(DISPLAY_TILE_SIZE * 1.35, DISPLAY_TILE_SIZE * 1.9);

        let spawnLocation = levels[0].findTile(levels[0].tilesetManager.spawnTile);

        spawnLocation.x *= levels[0].tilesetManager.displayTileSize;
        spawnLocation.y *= levels[0].tilesetManager.displayTileSize;
        spawnLocation.y -= size.y;

        player = new Player(spawnLocation, size, PLAYER_SIZE);

        p.noSmooth();
        p.frameRate(58);

        setupDatabaseConnection();
    };

    p.draw = () =>
    {
        p.background(backgroundImage);
        if (levelSelector.levelSelected != -1)
        {
            let currentLevel = levels[levelSelector.levelSelected];
            let nextLevel = levels[levelSelector.levelSelected + 1]
            currentLevel.collidableTiles = renderTileMap(p, currentLevel);
            player.update(p, currentLevel, playerImage, deadPlayerImage, playerArmImage, skullImage, levelSelector, nextLevel);
        }

        levelSelector.update(p, levels, levelButtonImage, skullImage, player);
        if(gameisPaused == true){
            p.push();
            p.fill(0, 0, 0, 200);
            p.rect(0, 0, p.width, p.height);
            p.fill(255);
            p.rect(p.width / 2 - 40, p.height / 2 - 50, 40, 150);
            p.rect(p.width / 2 + 40, p.height / 2 - 50, 40, 150);
            p.pop();
        }

    };

    p.keyPressed = () =>
    {
        if(p.keyCode == 80 && gameisPaused == false){
            p.noLoop();
            gameisPaused = true;
        } else if(p.keyCode == 80 && gameisPaused == true) {
            p.loop();
            gameisPaused = false;
        }
    };
}