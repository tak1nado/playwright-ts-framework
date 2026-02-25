import {StudentData} from "../../helpers/models/student/studentData";
import {TestKeyword} from "../../helpers/utils/testKeyword";
import {BaseSteps} from "./baseSteps";
import {StudentsManager} from "../../helpers/managers/studentsManager";
import {test} from "@playwright/test";

export class DataGeneratorSteps extends BaseSteps {

    constructor(private readonly studentsManager: StudentsManager,
                store: Map<TestKeyword, any>) {
        super(store);
    }

    async generateRandomValidStudentData() {
        await test.step('Generate random valid student data', async () => {
            const studentData: StudentData = this.studentsManager.generateRandomValidStudentData();
            this.putToStore(TestKeyword.STUDENT_DATA, studentData);
        });
    }
}