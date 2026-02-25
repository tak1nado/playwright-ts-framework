import {expect, test} from '@playwright/test';
import {StudentRegistrationPage} from "../../pages/studentRegistrationPage";
import {StudentData} from "../../helpers/models/student/studentData";
import {LocalDate} from "../../helpers/utils/localDate";
import {StudentRegistrationFormModal} from "../../pages/studentRegistrationFormModal";
import {TestKeyword} from "../../helpers/utils/testKeyword";
import {BaseSteps} from "./baseSteps";

export class StudentRegistrationFormSteps extends BaseSteps {

    constructor(private readonly studentRegistrationPage: StudentRegistrationPage,
                private readonly studentRegistrationFormModal: StudentRegistrationFormModal,
                store: Map<TestKeyword, any>) {
        super(store);
    }

    async openStudentRegistrationFormPage() {
        await test.step('GOpen student registration form page', async () => {
            await this.studentRegistrationPage.open();
        });
    }

    async fillInStudentRegistrationFormOnStudentRegistrationFormPage() {
        await test.step('Fill in student registration form', async () => {
            const studentData: StudentData = this.getFromStore(TestKeyword.STUDENT_DATA);
            await this.studentRegistrationPage.fillInFirstNameField(studentData.firstname);
            await this.studentRegistrationPage.fillInLastNameField(studentData.lastname);
            await this.studentRegistrationPage.fillInEmailField(studentData.email);
            await this.studentRegistrationPage.selectGenderRadiobutton(studentData.gender);
            await this.studentRegistrationPage.fillInPhoneNumberField(studentData.phoneNumber);
            await this.studentRegistrationPage.selectDateOfBirth(studentData.birthDay);
            await this.studentRegistrationPage.selectSubjects(studentData.subjects);
            await this.studentRegistrationPage.selectHobbiesCheckbox(studentData.hobbies);
            await this.studentRegistrationPage.uploadPicture(studentData.picture);
            await this.studentRegistrationPage.fillInAddress(studentData.address);
            await this.studentRegistrationPage.selectState(studentData.state);
            await this.studentRegistrationPage.selectCity(studentData.city);
        });
    }

    async clickOnSubmitButtonOnStudentRegistrationFormPage() {
        await test.step('Click on Submit button', async () => {
            await this.studentRegistrationPage.clickOnSubmitButton();
            //TODO create student instance to track it in framework and delete after tests
        });
    }

    async checkThatStudentRegistrationSubmissionPopUpIsOpened() {
        await test.step('Check that student registration submissions pop-up is opened', async () => {
            expect(await this.studentRegistrationFormModal.isOpened(),
                "Student Submission pop-up should be shown")
                .toBeTruthy();
        });
    }

    async checkThatStudentDataIsCorrectInStudentRegistrationSubmissionPopUp() {
        await test.step('Check that student data is correct on registration submissions pop-up', async () => {
            const studentData: StudentData = this.getFromStore(TestKeyword.STUDENT_DATA);

            expect.soft(await this.studentRegistrationFormModal.getFullName(),
                "Firstname and lastname data should be equal.")
                .toBe(`${studentData.firstname} ${studentData.lastname}`);
            expect.soft(await this.studentRegistrationFormModal.getEmailField(),
                "Email data should be equal.")
                .toBe(studentData.email ?? "");
            expect.soft(await this.studentRegistrationFormModal.getGender(),
                "Gender data should be equal.")
                .toBe(studentData.gender?.genderText ?? "");
            expect.soft(await this.studentRegistrationFormModal.getPhoneNumber(),
                "Phone number data should be equal.")
                .toBe(studentData.phoneNumber ?? "");
            expect.soft(await this.reformatDate(await this.studentRegistrationFormModal.getDateOfBirth()),
                "Date od birth data should be equal.")
                .toBe(studentData.getBirthDayString());
            expect.soft(await this.studentRegistrationFormModal.getSubjects(),
                "Subjects data should be equal.")
                .toEqual(studentData.subjects?.map(s => s.subjectText) ?? []);
            expect.soft(await this.studentRegistrationFormModal.getHobbies(),
                "Hobbies data should be equal.")
                .toEqual(studentData.hobbies?.map(hobby => hobby.hobbyText) ?? []);
            expect.soft(await this.studentRegistrationFormModal.getPictureName(),
                "Picture name should be equal.")
                .toBe(studentData.picture?.fileName);
            expect.soft(await this.studentRegistrationFormModal.getAddress(),
                "Address data should be equal.")
                .toBe(studentData.address);
            expect.soft(await this.studentRegistrationFormModal.getStateCity(),
                "State and City data should be equal.")
                .toBe(`${studentData.state?.stateText} ${studentData.city?.cityText}`);
        });
    }

    async reformatDate(actualDateString: string): Promise<string> {
        const date = LocalDate.parseFromCustomFormat(actualDateString);
        return date.toString();
    }
}