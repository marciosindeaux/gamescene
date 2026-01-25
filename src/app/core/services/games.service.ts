import { Injectable } from '@angular/core';
import GametsvController from '../../controllers/spreadsheet/gametsv.controller';
import { map, Observable } from 'rxjs';
import GameData from 'src/app/core/models/gamedata.model';

@Injectable({
    providedIn: 'root',
})
export default class GamesService {
    constructor(public gametsvController: GametsvController) {}

    getGameData(): Observable<GameData[]> {
        return this.gametsvController.getTSVData().pipe(
            map((data: string[]) => {
                return data.map((line: string) => {
                    const columns = line.split('\t');
                    return {
                        name: columns[1],
                        releaseDate: columns[2],
                        endingDate: columns[3],
                        consoleStore: columns[4],
                        text: columns[7],
                        score: Number(columns[8]),
                        lifeGame: columns[9] === 'true',
                        plattaform: columns[10],
                    } as GameData;
                });
            }),
        );
    }

    aggregateGameData(gameDataArray: GameData[]): void {
        console.log('Aggregating game data:', gameDataArray);
    }
}
