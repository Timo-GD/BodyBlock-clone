import { Level } from "../level editor/level";
import { parseTileMap } from "../level editor/tileMapParser";

export function LoadLevels(p, levelMaps, tilesetManager, gravity)
{
    let levels = [];

    for (let i = 0; i < levelMaps.length; i++) 
    {
        let tileMap = parseTileMap(levelMaps[i]);
        let newLevel = new Level(tilesetManager, tileMap, gravity);
        levels.push(newLevel);
    }

    return levels;
}

export function LoadLevelMaps(p, levelAmount)
{
    let mapDatas = [];

    for (let i = 0; i < levelAmount; i++) 
    {
        let mapJson = p.loadJSON('assets/levels/bb-0' + (i + 1) +'.json');
        mapDatas.push(mapJson);
    }

    return mapDatas;
}