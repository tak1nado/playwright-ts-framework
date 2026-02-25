import {Locator, Page} from '@playwright/test';
import { step } from '../helpers/utils/stepDecorator';

export abstract class BasePage {
    protected constructor(protected readonly page: Page) {}

    protected locator(selector: string): Locator {
        return this.page.locator(selector);
    }

    async screenshot(name: string) {
        return await this.page.screenshot({ path: `screenshots/${name}.png` });
    }

    @step('Open page: {0}')
    async open(url: string): Promise<void> {
        await this.page.goto(url);
    }

    @step('Wait for page to load')
    async waitForLoad(): Promise<void> {
        await this.page.waitForLoadState('domcontentloaded');
    }

    async getCurrentUrl(): Promise<string> {
        return this.page.url();
    }
}