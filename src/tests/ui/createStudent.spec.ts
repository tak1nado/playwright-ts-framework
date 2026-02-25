import {test} from '../../fixtures/fixtures';

test.describe('Validate created Student data', () => {
    test.beforeEach(
        async ({switchUserSteps, studentRegistrationFormSteps}) => {
            await switchUserSteps.switchToStorefrontGuest();
            await studentRegistrationFormSteps.openStudentRegistrationFormPage();
        });

    test('Check that student submission success pop-up data corresponds submitted data',
        async ({
                   studentRegistrationFormSteps,
                   dataGeneratorSteps
               }) => {
            await dataGeneratorSteps.generateRandomValidStudentData();
            await studentRegistrationFormSteps.fillInStudentRegistrationFormOnStudentRegistrationFormPage();
            await studentRegistrationFormSteps.clickOnSubmitButtonOnStudentRegistrationFormPage();
            await studentRegistrationFormSteps.checkThatStudentRegistrationSubmissionPopUpIsOpened();
            await studentRegistrationFormSteps.checkThatStudentDataIsCorrectInStudentRegistrationSubmissionPopUp();
        });
});