import { Locator, Page } from '@playwright/test';
import { step } from '../helpers/utils/stepDecorator'; // Предположим, у вас есть декоратор для Allure

export class StudentRegistrationFormModal {
    constructor(private readonly page: Page) {}

    private get modalContainer() {
        return this.page.getByRole('dialog');
    }

    private getRowValue(text: string): Locator {
        return this.modalContainer.locator(`tr:has-text("${text}")`).locator('td').nth(1);
    }

    private get studentFullNameLabel() { return this.getRowValue('Student Name'); }
    private get studentEmailLabel() { return this.getRowValue('Student Email'); }
    private get studentGenderLabel() { return this.getRowValue('Gender'); }
    private get studentMobileLabel() { return this.getRowValue('Mobile'); }
    private get studentDateOfBirthLabel() { return this.getRowValue('Date of Birth'); }
    private get studentSubjectsLabel() { return this.getRowValue('Subjects'); }
    private get studentHobbiesLabel() { return this.getRowValue('Hobbies'); }
    private get studentPictureLabel() { return this.getRowValue('Picture'); }
    private get studentAddressLabel() { return this.getRowValue('Address'); }
    private get studentStateCityLabel() { return this.getRowValue('State and City'); }
    private get closeButton() { return this.modalContainer.getByRole('button', { name: 'Close' }); }

    @step('Get full name')
    async getFullName(): Promise<string> {
        return (await this.studentFullNameLabel.textContent()) ?? "";
    }

    @step('Get email')
    async getEmailField(): Promise<string> {
        return (await this.studentEmailLabel.textContent()) ?? "";
    }

    @step('Get gender')
    async getGender(): Promise<string> {
        return (await this.studentGenderLabel.textContent()) ?? "";
    }

    @step('Get phone number')
    async getPhoneNumber(): Promise<string> {
        return (await this.studentMobileLabel.textContent()) ?? "";
    }

    @step('Get date of birth')
    async getDateOfBirth(): Promise<string> {
        return (await this.studentDateOfBirthLabel.textContent()) ?? "";
    }

    @step('Get subjects')
    async getSubjects(): Promise<string[]> {
        const text = await this.studentSubjectsLabel.textContent();
        return text ? text.split(',').map(s => s.trim()) : [];
    }

    @step('Get hobbies')
    async getHobbies(): Promise<string[]> {
        const text = await this.studentHobbiesLabel.textContent();
        return text ? text.split(',').map(s => s.trim()) : [];
    }

    @step('Get picture name')
    async getPictureName(): Promise<string> {
        return (await this.studentPictureLabel.textContent()) ?? "";
    }

    @step('Get address')
    async getAddress(): Promise<string> {
        return (await this.studentAddressLabel.textContent()) ?? "";
    }

    @step('Get state and city')
    async getStateCity(): Promise<string> {
        return (await this.studentStateCityLabel.textContent()) ?? "";
    }

    @step('Close Student submission pop-up')
    async closeModal(): Promise<void> {
        await this.closeButton.click();
    }

    async isOpened(): Promise<boolean> {
        return await this.modalContainer.isVisible();
    }
}