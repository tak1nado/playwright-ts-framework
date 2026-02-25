import {State} from "./state";

export class City {
    private constructor(
        public readonly state: State,
        public readonly cityText: string
    ) {}

    static readonly DELHI = new City(State.NCR, 'Delhi');
    static readonly AGRA = new City(State.UTTAR_PRADESH, 'Agra');
    static readonly KARNAL = new City(State.HARYANA, 'Karnal');
    static readonly JAISELMER = new City(State.RAJASTHAN, 'Jaiselmer');

    static values(): City[] {
        return [
            City.DELHI,
            City.AGRA,
            City.KARNAL,
            City.JAISELMER
        ];
    }

    static getRandom(): City {
        const values = City.values();
        const rnd = Math.floor(Math.random() * values.length);
        return values[rnd];
    }
}