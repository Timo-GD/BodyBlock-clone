import { HICCloud } from "../hbo-ict-cloud";

const API_URL = 'https://api.hbo-ict.cloud';
const API_KEY = 'pb2gdd2425_kaaxiigaakee28.kcnACeL9e0Sa9V1N';
const DATABASE_NAME = 'pb2gdd2425_kaaxiigaakee28_live';

export function setupDatabaseConnection()
{
    const isConfigured = HICCloud.API.configure
    ({
        url: API_URL,
        apiKey: API_KEY,
        database: DATABASE_NAME
    });

    if (!isConfigured)
    {
        console.error('Failed to connect to the database');
        return false;
    }

    return true;
}

export async function getPlayerData(playerName)
{
    try
    {
        const playerQuery = 'SELECT * FROM PLAYER_DATA WHERE player_name = ?';
        return HICCloud.API.queryDatabase(playerQuery, playerName);
    }
    catch (error)
    {
        console.error('Failed to fetch player data:', error);
        return null;
    }
}

export async function updatePlayerData(playerName, levelDeaths)
{
    try
    {
        let updateQuery = 'UPDATE PLAYER_DATA SET '
        for (let i = 0; i < levelDeaths.length; i++)
        {
            updateQuery += `level_${i + 1}_deaths = ?`;
            if (i < levelDeaths.length - 1)
                updateQuery += ', ';
        }
        updateQuery += ' WHERE player_name = ?';

        console.log('Update Query:', updateQuery);

        return HICCloud.API.queryDatabase(updateQuery, ...levelDeaths, playerName);
    }
    catch (error)
    {
        console.error('Failed to update player data:', error);
    }
}

export async function updatePlayerLevelDeath(playerName, levelIndex, levelDeaths)
{
    try
    {
        let updateQuery = `UPDATE PLAYER_DATA SET level_${levelIndex}_deaths = ? WHERE player_name = ?`;
        return HICCloud.API.queryDatabase(updateQuery, levelDeaths, playerName);
    }
    catch (error)
    {
        console.error('Failed to update player level death:', error);
    }
}

export async function insertPlayerData(playerName){
    try
    {
        let insertQuery = `INSERT INTO PLAYER_DATA (player_name) VALUES (?)`
        return HICCloud.API.queryDatabase(insertQuery, playerName);
    }
    catch(error)
    {
        console.error('Failed to insert player data:', error);
    }
}