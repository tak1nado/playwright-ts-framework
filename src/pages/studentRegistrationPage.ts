import {Page} from "@playwright/test";
import {Gender} from "../helpers/models/student/gender";
import {LocalDate} from "../helpers/utils/localDate";
import {Subject} from "../helpers/models/student/subject";
import {Hobby} from "../helpers/models/student/hobby";
import {City} from "../helpers/models/student/city";
import {State} from "../helpers/models/student/state";
import {BasePage} from "./basePage";
import {TestFile} from "../helpers/utils/testFile";
import {step} from "../helpers/utils/stepDecorator";

export class StudentRegistrationPage extends BasePage {

    private PAGE_URL = "https://demoqa.com/automation-practice-form";

    private readonly firstNameField = () => this.page.getByPlaceholder('First Name');
    private readonly lastNameField = () => this.page.getByPlaceholder('Last Name');
    private readonly emailField = () => this.page.locator('#userEmail');
    private readonly mobileField = () => this.page.getByPlaceholder('Mobile Number');
    private readonly currentAddressField = () => this.page.getByPlaceholder('Current Address');
    private readonly genderBlock = () => this.page.locator('#genterWrapper');
    private readonly hobbiesBlock = () => this.page.locator('#hobbiesWrapper');
    private readonly subjectsField = () => this.page.locator('#subjectsContainer');
    private readonly dateOfBirthField = () => this.page.locator('#dateOfBirth');
    private readonly dateOfBirthYearSelect = () => this.page.locator('.react-datepicker__year-select');
    private readonly dateOfBirthMonthSelect = () => this.page.locator('.react-datepicker__month-select');
    private readonly DATE_OF_BIRTH_FORM_DAY_XPATH = "//div[contains(@class, 'react-datepicker__day') and not(contains(@class, 'outside-month')) and text()='%s']";
    private readonly uploadPictureInput = () => this.page.locator('#uploadPicture');
    private readonly cityDropDown = () => this.page.locator('#city');
    private readonly stateDropDown = () => this.page.locator('#state');
    private readonly submitButton = () => this.page.getByRole('button', {name: 'Submit'});

    constructor(page: Page) {
        super(page);
    }

    @step("Fill in First name field with {0}")
    async fillInFirstNameField(firstName: string | undefined) {
        if (firstName !== undefined && firstName !== null) {
            await this.firstNameField().fill(firstName);
        }
    }

    @step("Fill in Last name field with {0}")
    async fillInLastNameField(lastName: string | undefined) {
        if (lastName !== undefined && lastName !== null) {
            await this.lastNameField().fill(lastName);
        }
    }

    @step("Fill in Email field with {0}")
    async fillInEmailField(email: string | undefined) {
        if (email !== undefined && email !== null) {
            await this.emailField().fill(email);
        }
    }

    @step("Select Gender radiobutton with {0}")
    async selectGenderRadiobutton(gender: Gender | undefined) {
        if (gender !== undefined && gender !== null) {
            await this.genderBlock().getByRole('radio', {
                name: gender.genderText,
                exact: true,
            })
                .check();
        }
    }

    @step("Fill in Phone number field with {0}")
    async fillInPhoneNumberField(phoneNumber: string | undefined) {
        if (phoneNumber !== undefined && phoneNumber !== null) {
            await this.mobileField().fill(phoneNumber);
        }
    }

    @step("Select date of birth {0}")
    async selectDateOfBirth(dateOfBirth: LocalDate | undefined) {
        if (dateOfBirth !== undefined && dateOfBirth !== null) {
            await this.dateOfBirthField().click();
            await this.selectDate(dateOfBirth);
        }
    }

    async selectDate(targetDate: LocalDate) {
        const targetYear = targetDate.year.toString();
        const targetMonth = targetDate.monthName;
        const targetDay = targetDate.day.toString();

        // Select year
        await this.dateOfBirthYearSelect().selectOption(targetYear);
        // Select month (by visible text)
        await this.dateOfBirthMonthSelect().selectOption({label: targetMonth});
        // Select day
        const finalDayLocator = this.DATE_OF_BIRTH_FORM_DAY_XPATH.replace('%s', targetDay);
        await this.page.locator(finalDayLocator).click();
    }

    @step("Select subjects {0}")
    async selectSubjects(subjects: Subject[] | undefined): Promise<void> {
        if (subjects !== undefined && subjects !== null) {
            for (const subject of subjects) {
                await this.selectSubject(subject);
            }
        }
    }

    @step("Select subject {0}")
    async selectSubject(subject: Subject): Promise<void> {
        await this.subjectsField().fill(subject.subjectText);
        await this.subjectsField()
            .getByText(subject.subjectText, {exact: true})
            .click();
    }

    @step("Select hobbies {0}")
    async selectHobbiesCheckbox(hobbies: Hobby[] | undefined) {
        if (hobbies !== undefined && hobbies !== null) {
            for (const hobby of hobbies) {
                await this.selectHobbyCheckbox(hobby);
            }
        }
    }

    @step("Select hobby {0}")
    async selectHobbyCheckbox(hobby: Hobby) {
        await this.hobbiesBlock().getByLabel(hobby.hobbyText).check();
    }

    @step("Upload picture {0}")
    async uploadPicture(file: TestFile | undefined) {
        if (file !== undefined && file !== null) {
            await this.uploadPictureInput().setInputFiles(file.absolutePath);
        }
    }

    @step("Fill in Address field with {0}")
    async fillInAddress(address: string | undefined) {
        if (address !== undefined && address !== null) {
            await this.currentAddressField().fill(address);
        }
    }

    @step("Select city {0}")
    async selectCity(city: City | undefined) {
        if (city !== undefined && city !== null) {
            await this.cityDropDown().click();
            await this.cityDropDown()
                .getByText(city.cityText, {exact: true})
                .click();
        }
    }

    @step("Select state {0}")
    async selectState(state: State | undefined) {
        if (state !== undefined && state !== null) {
            await this.stateDropDown().click();
            await this.stateDropDown()
                .getByText(state.stateText, {exact: true})
                .click();
        }
    }

    @step("Click on Submit button")
    async clickOnSubmitButton() {
        await this.submitButton().click();
    }

    async getPageUrl(): Promise<string> {
        return this.PAGE_URL;
    }

    async open() {
        await super.open(this.PAGE_URL);
    }
}