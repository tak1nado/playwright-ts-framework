export class Subject {
    private constructor(
        public readonly subjectText: string
    ) {}

    static readonly ENGLISH = new Subject('English');
    static readonly MATHS = new Subject('Maths');
    static readonly ARTS = new Subject('Arts');

    static values(): Subject[] {
        return [
            Subject.ENGLISH,
            Subject.MATHS,
            Subject.ARTS,
        ];
    }

    static getRandom(): Subject {
        const values = Subject.values();
        const rnd = Math.floor(Math.random() * values.length);
        return values[rnd];
    }

    static getRandomUnique(count: number): Subject[] {
        const allSubjects = [...Subject.values()];

        if (count >= allSubjects.length) {
            return allSubjects;
        }

        // shuffle
        for (let i = allSubjects.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [allSubjects[i], allSubjects[j]] = [allSubjects[j], allSubjects[i]];
        }

        return allSubjects.slice(0, count);
    }
}