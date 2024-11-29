import { Level } from "../level editor/level";
import { parseTileMap } from "../level editor/tileMapParser";

export function LoadLevels(p, levelMaps, tilesetManager, gravity) 
{
    return levelMaps.map(map => new Level(tilesetManager, parseTileMap(map), gravity));
}


export function LoadLevelMaps(p, levelAmount) 
{
    return Array.from({length: levelAmount}, (_, i) => 
        p.loadJSON(`assets/levels/bb-0${i + 1}.json`)
    );
}
