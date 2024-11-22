import { Player } from './player/player.js';
import { Vector2 } from './framework/vector2.js';
import { TilesetManager } from './level editor/tilesetManager.js';
import { parseTileMap, renderTileMap } from './level editor/tileMapParser.js';
import { PlayerBody } from './player/playerBody.js';

export default function sketch(p)
{
    let img;
    let player;
    let playerBody;
    let playerImage;
    let gravitationalConstant = -9.81;
    let tileset;
    let tilesetManager;
    let tileMap;
    let mapData;

    const ORIGINAL_TILE_SIZE = 16;
    const SCALE_FACTOR = 1.5;
    const DISPLAY_TILE_SIZE = ORIGINAL_TILE_SIZE * SCALE_FACTOR;
    const PLAYER_SIZE = new Vector2(DISPLAY_TILE_SIZE * 2, DISPLAY_TILE_SIZE * 2);

    p.preload = () =>
    {
        tileset = p.loadImage('assets/images/BasicTileset.png');
        mapData = p.loadJSON('assets/levels/TestLevel.json');
        playerImage = p.loadImage('assets/images/player.png');
    };

    p.setup = () =>
    {
        const canvasWidth = mapData.width * DISPLAY_TILE_SIZE;
        const canvasHeight = mapData.height * DISPLAY_TILE_SIZE;
        p.createCanvas(canvasWidth, canvasHeight);

        player = new Player(new Vector2(canvasWidth/2, canvasHeight/2), new Vector2(DISPLAY_TILE_SIZE * 1.35, DISPLAY_TILE_SIZE * 2), PLAYER_SIZE);
        playerBody = new PlayerBody(new Vector2(canvasWidth/2, canvasHeight/2), new Vector2(DISPLAY_TILE_SIZE * 1.35, DISPLAY_TILE_SIZE * 2), PLAYER_SIZE);

        tilesetManager = new TilesetManager(tileset, ORIGINAL_TILE_SIZE, SCALE_FACTOR);
        tileMap = parseTileMap(mapData);

        p.noSmooth();
    };

    p.draw = () =>
    {
        p.background('#546e7a');

        const collidableTiles = renderTileMap(p, tileMap, tilesetManager);

        player.update(p, gravitationalConstant, collidableTiles, playerImage);
        playerBody.update(p, gravitationalConstant, collidableTiles, playerImage);
    };
}