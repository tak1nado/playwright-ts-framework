import { LocalDate } from './localDate';
import path from 'node:path';
import crypto from 'node:crypto';
import {TestFile} from "./testFile";

export class RandomUtils {

    /* =======================
       NUMBERS
    ======================= */

    getRandomFloat(leftLimit: number, rightLimit: number): number {
        const value = leftLimit + Math.random() * (rightLimit - leftLimit);
        return Number(value.toFixed(2));
    }

    getRandomDouble(leftLimit: number, rightLimit: number): number {
        const value = leftLimit + Math.random() * (rightLimit - leftLimit);
        return Number(value.toFixed(2));
    }

    getRandomNumberInRange(min: number, max: number): number {
        if (min >= max) {
            throw new Error('max must be greater than min');
        }
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    getRandomNumberInRangeExcludingNumbers(
        min: number,
        max: number,
        excludingNumbers: number[]
    ): number {
        const range: number[] = [];
        for (let i = min; i <= max; i++) {
            if (!excludingNumbers.includes(i)) {
                range.push(i);
            }
        }

        if (range.length === 0) {
            throw new Error('No available numbers after excluding');
        }

        return range[Math.floor(Math.random() * range.length)];
    }

    /* =======================
       STRINGS
    ======================= */

    generateRandomLogin(): string {
        return `login-${crypto.randomUUID()}`;
    }

    generateRandomPassword(): string {
        return `pass-${this.randomAlphanumeric(9)}`;
    }

    generateRandomString(): string {
        return `text-${this.randomAlphabetic(9)}`;
    }

    generateRandomEmail(): string {
        return `email-${crypto.randomUUID()}@test.test`;
    }

    generateRandomNumericNumberOfSymbolsInRange(min: number, max: number): string {
        return this.randomNumeric(this.getRandomNumberInRange(min, max));
    }

    generateRandomAlphabetic(length: number): string {
        return this.randomAlphabetic(length);
    }

    generateRandomAlphanumeric(length: number): string {
        return this.randomAlphanumeric(length);
    }

    generateRandomNumeric(length: number): string {
        return this.randomNumeric(length);
    }

    generateRandomAlphabeticNumberOfSymbolsInRange(min: number, max: number): string {
        return this.randomAlphabetic(this.getRandomNumberInRange(min, max));
    }

    generateRandomAlphanumericString(length: number): string {
        return this.randomAlphanumeric(length);
    }

    generateRandomAlphanumericStringNumberOfSymbolsInRange(min: number, max: number): string {
        return this.randomAlphanumeric(this.getRandomNumberInRange(min, max));
    }

    /* =======================
       DATES (LocalDate)
    ======================= */

    generateRandomLocalDate(minDate: LocalDate, maxDate: LocalDate): LocalDate {
        const minEpoch = minDate.toEpochDay();
        const maxEpoch = maxDate.toEpochDay();

        const randomDay =
            Math.floor(Math.random() * (maxEpoch - minEpoch + 1)) + minEpoch;

        return LocalDate.ofEpochDay(randomDay);
    }

    generateRandomBirthDay(): LocalDate {
        const today = LocalDate.now();
        const twentyYearsAgo = today.minusYears(20);
        const yesterday = today.minusDays(1);

        return this.generateRandomLocalDate(twentyYearsAgo, yesterday);
    }

    generateRandomPastDate(): LocalDate {
        const today = LocalDate.now();
        const oneYearAgo = today.minusYears(1);
        const yesterday = today.minusDays(1);

        return this.generateRandomLocalDate(oneYearAgo, yesterday);
    }

    generateRandomFutureDate(): LocalDate {
        const tomorrow = LocalDate.now().plusDays(1);
        const oneYearLater = LocalDate.now().plusYears(1);

        return this.generateRandomLocalDate(tomorrow, oneYearLater);
    }

    generateRandomDateAfterDate(date: LocalDate): LocalDate {
        const tomorrow = date.plusDays(1);
        const oneYearLater = date.plusYears(1);

        return this.generateRandomLocalDate(tomorrow, oneYearLater);
    }

    /* =======================
       FILES
    ======================= */

    getDefaultFile(): TestFile {
        const relativePath = path.resolve(
            'src/tests/resources/TestPicture001.png'
        );

        return new TestFile(relativePath);
    }

    /* =======================
       INTERNAL HELPERS
    ======================= */

    private randomAlphabetic(length: number): string {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
        return this.randomFromChars(chars, length);
    }

    private randomNumeric(length: number): string {
        const chars = '0123456789';
        return this.randomFromChars(chars, length);
    }

    private randomAlphanumeric(length: number): string {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        return this.randomFromChars(chars, length);
    }

    private randomFromChars(chars: string, length: number): string {
        let result = '';
        for (let i = 0; i < length; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return result;
    }
}