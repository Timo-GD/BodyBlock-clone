import { Player } from './player/player.js';
import { Vector2 } from './framework/vector2.js';
import { TilesetManager } from './level editor/tilesetManager.js';
import { renderTileMap } from './level editor/tileMapParser.js';
import { LevelSelector } from './level editor/levelSelector.js';
import { LoadLevelMaps, LoadLevels } from './level/levelLoader.js';
import { setupDatabaseConnection, getPlayerData, insertPlayerData, getHighScores } from './framework/apiManager.js';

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
    let gameIsPaused = false;

    let levelSelector;
    let levels = [];
    let levelMaps = [];

    let playerName;
    let playerDeaths = [-1, -1, -1, -1, -1, -1, -1, -1, -1];
    let levelHighScores = [[]];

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

        let insertPlayer = false;

        let person = prompt("Please enter your name", "");

        if (person != "" && person != null)
        {
            getPlayerData(person).then( (response) =>
            {
                if (response == null || response.length <= 0)
                {
                    insertPlayerData(person).then((response) =>
                    {
                        getPlayerData(playerName).then((response) =>
                        {
                            let { level_1_deaths, level_2_deaths, level_3_deaths, level_4_deaths, level_5_deaths, level_6_deaths, level_7_deaths, level_8_deaths, level_9_deaths } = response[0];
                            playerDeaths = [level_1_deaths, level_2_deaths, level_3_deaths, level_4_deaths, level_5_deaths, level_6_deaths, level_7_deaths, level_8_deaths, level_9_deaths];
                        })
                    });
                    insertPlayer = true;
                }
                else
                    console.log("EXISTS");
            });
        }

        playerName = person;

        if (insertPlayer)
        {
            getPlayerData(playerName).then((response) =>
            {
                let { level_1_deaths, level_2_deaths, level_3_deaths, level_4_deaths, level_5_deaths, level_6_deaths, level_7_deaths, level_8_deaths, level_9_deaths } = response[0];
                playerDeaths = [level_1_deaths, level_2_deaths, level_3_deaths, level_4_deaths, level_5_deaths, level_6_deaths, level_7_deaths, level_8_deaths, level_9_deaths];
            })
        }

        for (let i = 0; i < levels.length; i++)
        {
            getHighScores(i + 1).then((response) =>
            {
                levelHighScores[i] = response;
            })
        }

        player.playerName = playerName;
    };

    let wasPlaying = false;

    p.draw = () =>
    {
        p.background(backgroundImage);

        if (levelSelector.levelSelected != -1)
        {
            let currentLevel = levels[levelSelector.levelSelected];
            let nextLevel = levels[levelSelector.levelSelected + 1]
            currentLevel.collidableTiles = renderTileMap(p, currentLevel);
            player.update(p, currentLevel, playerImage, deadPlayerImage, playerArmImage, skullImage, levelSelector, nextLevel);
            wasPlaying = true;
        }

        //levelSelector.update(p, levels, levelButtonImage, skullImage, player);
        if(gameIsPaused == true){
            p.push();
            p.fill(0, 0, 0, 200);
            p.rect(0, 0, p.width, p.height);
            p.fill(255);
            p.rect(p.width / 2 - 40, p.height / 2 - 50, 40, 150);
            p.rect(p.width / 2 + 40, p.height / 2 - 50, 40, 150);
            p.pop();
        }
        if (wasPlaying && levelSelector.levelSelected == -1)
        {
            getPlayerData(playerName).then((response) =>
            {
                let { level_1_deaths, level_2_deaths, level_3_deaths, level_4_deaths, level_5_deaths, level_6_deaths, level_7_deaths, level_8_deaths, level_9_deaths } = response[0];
                playerDeaths = [level_1_deaths, level_2_deaths, level_3_deaths, level_4_deaths, level_5_deaths, level_6_deaths, level_7_deaths, level_8_deaths, level_9_deaths];
            })

            for (let i = 0; i < levels.length; i++)
            {
                getHighScores(i + 1).then((response) =>
                {
                    levelHighScores[i] = response;
                })
            }

            wasPlaying = false;
        }

        levelSelector.update(p, levels, levelButtonImage, skullImage, player, playerDeaths, levelHighScores);

    };

    p.keyPressed = () =>
    {
        if(p.keyCode == 80 && gameIsPaused == false){
            p.noLoop();
            gameIsPaused = true;
        } else if(p.keyCode == 80 && gameIsPaused == true) {
            p.loop();
            gameIsPaused = false;
        }
    };
}