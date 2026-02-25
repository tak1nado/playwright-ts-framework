import {Gender} from "./gender";
import {LocalDate} from "../../utils/localDate";
import {Subject} from "./subject";
import {Hobby} from "./hobby";
import {City} from "./city";
import {State} from "./state";
import {TestFile} from "../../utils/testFile";

export class StudentData {
    public firstname?: string;
    public lastname?: string;
    public email?: string;
    public gender?: Gender;
    public phoneNumber?: string;
    public birthDay?: LocalDate; // Используем ваш класс
    public subjects?: Subject[];
    public hobbies?: Hobby[];
    public picture?: TestFile;
    public address?: string;
    public city?: City;
    public state?: State;

    constructor(init?: Partial<StudentData>) {
        Object.assign(this, init);
    }

    public getBirthDayString(): string | undefined {
        return this.birthDay?.toString();
    }

    public update(newData: Partial<StudentData>): void {
        Object.entries(newData).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
                (this as any)[key] = value;
            }
        });
    }

    public getCopy(): StudentData {
        return new StudentData({...this});
    }

    static builder(): StudentDataBuilder {
        return new StudentDataBuilder();
    }
}


class StudentDataBuilder {
    private readonly data: Partial<StudentData> = {};

    firstname(val: string) {
        this.data.firstname = val;
        return this;
    }

    lastname(val: string) {
        this.data.lastname = val;
        return this;
    }

    email(val: string) {
        this.data.email = val;
        return this;
    }

    gender(val: Gender) {
        this.data.gender = val;
        return this;
    }

    phoneNumber(val: string) {
        this.data.phoneNumber = val;
        return this;
    }

    birthDay(val: LocalDate) {
        this.data.birthDay = val;
        return this;
    }

    subjects(val: Subject[]) {
        this.data.subjects = val;
        return this;
    }

    hobbies(val: Hobby[]) {
        this.data.hobbies = val;
        return this;
    }

    picture(val: TestFile) {
        this.data.picture = val;
        return this;
    }

    address(val: string) {
        this.data.address = val;
        return this;
    }

    city(val: City) {
        this.data.city = val;
        return this;
    }

    state(val: State) {
        this.data.state = val;
        return this;
    }

    build(): StudentData {
        return new StudentData(this.data);
    }
}