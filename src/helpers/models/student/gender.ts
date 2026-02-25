export class Gender {
    private constructor(
        public readonly genderText: string
    ) {}

    static readonly MALE = new Gender('Male');
    static readonly FEMALE = new Gender('Female');
    static readonly OTHER = new Gender('Other');

    static values(): Gender[] {
        return [
            Gender.MALE,
            Gender.FEMALE,
            Gender.OTHER
        ];
    }

    static getRandom(): Gender {
        const values = Gender.values();
        const rnd = Math.floor(Math.random() * values.length);
        return values[rnd];
    }
}