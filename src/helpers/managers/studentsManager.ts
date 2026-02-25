import {InstanceAlreadyPickedException} from "../exceptions/instanceAlreadyPickedException";
import {StudentData} from "../models/student/studentData";
import {City} from "../models/student/city";
import {Gender} from "../models/student/gender";
import {Subject} from "../models/student/subject";
import {Hobby} from "../models/student/hobby";
import {Student} from "../models/student/student";
import {RandomUtils} from "../utils/randomUtils";

export class StudentsManager {
    private readonly randomUtils: RandomUtils;

    private readonly students: Student[] = [];
    private readonly pickedStudents: Student[] = [];

    private readonly threadLocalStudents: Student[] = [];

    constructor(randomUtils: RandomUtils) {
        this.randomUtils = randomUtils;
    }

    createInstance(id: number, studentData: StudentData): Student {
        const student = this.pick(new Student(id, studentData));
        this.students.push(student);
        return student;
    }

    getAllStudents(): Student[] {
        return this.students;
    }

    generateRandomValidStudentData(): StudentData {
        const randomCity = City.getRandom();

        return StudentData.builder()
            .firstname(this.randomUtils.generateRandomString())
            .lastname(this.randomUtils.generateRandomString())
            .email(this.randomUtils.generateRandomEmail())
            .gender(Gender.getRandom())
            .phoneNumber(this.randomUtils.generateRandomNumeric(10))
            .birthDay(this.randomUtils.generateRandomBirthDay())
            .subjects(Subject.getRandomUnique(2))
            .hobbies(Hobby.getRandomUnique(2))
            .picture(this.randomUtils.getDefaultFile())
            .address(this.randomUtils.generateRandomAlphanumeric(10))
            .city(randomCity)
            .state(randomCity.state)
            .build();
    }

    getNotPickedStudents(): Student[] {
        return this.students.filter(
            student => !this.pickedStudents.includes(student)
        );
    }

    pick(student: Student): Student {
        if (!this.isPicked(student)) {
            this.pickedStudents.push(student);

            if (!this.threadLocalStudents.includes(student)) {
                this.threadLocalStudents.push(student);
            }
        } else {
            throw new InstanceAlreadyPickedException(
                `Student with id ${student.id} already picked`
            );
        }

        return student;
    }

    isPicked(student: Student): boolean {
        return this.pickedStudents.includes(student);
    }

    unpickThreadStudent(student: Student): void {
        this.removeFromArray(this.pickedStudents, student);
        this.removeFromArray(this.threadLocalStudents, student);
    }

    unpickThreadStudents(): void {
        for (const student of this.threadLocalStudents) {
            this.removeFromArray(this.pickedStudents, student);
        }
        this.threadLocalStudents.length = 0;
    }

    private removeFromArray<T>(array: T[], item: T): void {
        const index = array.indexOf(item);
        if (index !== -1) {
            array.splice(index, 1);
        }
    }
}