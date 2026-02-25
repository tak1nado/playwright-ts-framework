export class State {
    private constructor(
        public readonly stateText: string
    ) {}

    static readonly NCR = new State('NCR');
    static readonly UTTAR_PRADESH = new State('Uttar Pradesh');
    static readonly HARYANA = new State('Haryana');
    static readonly RAJASTHAN = new State('Rajasthan');

    static values(): State[] {
        return [
            State.NCR,
            State.UTTAR_PRADESH,
            State.HARYANA,
            State.RAJASTHAN
        ];
    }
}