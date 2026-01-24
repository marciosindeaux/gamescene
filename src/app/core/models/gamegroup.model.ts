import GameData from './gamedata.model';

export default interface GameGroup {
    aggregatorKey: string;
    aggregatorValue: string;
    games: GameData[];
}
