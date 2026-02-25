import { StudentData } from './studentData';

export class Student {
    constructor(
        public readonly id: number,
        public studentData: StudentData
    ) {}

    update(newStudentData?: StudentData): void {
        if (newStudentData) {
            this.studentData.update(newStudentData);
        }
    }
}