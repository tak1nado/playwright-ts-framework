export class Hobby {
    private constructor(
        public readonly hobbyText: string
    ) {}

    static readonly SPORTS = new Hobby('Sports');
    static readonly READING = new Hobby('Reading');
    static readonly MUSIC = new Hobby('Music');

    static values(): Hobby[] {
        return [
            Hobby.SPORTS,
            Hobby.READING,
            Hobby.MUSIC,
        ];
    }

    static getRandom(): Hobby {
        const values = Hobby.values();
        const rnd = Math.floor(Math.random() * values.length);
        return values[rnd];
    }

    static getRandomUnique(count: number): Hobby[] {
        const allHobbies = [...Hobby.values()];

        if (count >= allHobbies.length) {
            return allHobbies;
        }

        // shuffle
        for (let i = allHobbies.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [allHobbies[i], allHobbies[j]] = [allHobbies[j], allHobbies[i]];
        }

        return allHobbies.slice(0, count);
    }
}