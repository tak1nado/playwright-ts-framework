import {Page} from "@playwright/test";

export class BrowserTabSession {
    public readonly page: Page;
    public active: boolean;

    constructor(page: Page) {
        this.page = page;
        this.active = true;
    }
}