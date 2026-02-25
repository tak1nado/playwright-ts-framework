import { BrowserContext, ConsoleMessage } from '@playwright/test';
import {BrowserTabSession} from "./browserTabSession";


export class BrowserSession {
    public readonly browserContext: BrowserContext;
    public readonly browserTabSessions: BrowserTabSession[] = [];
    public readonly consoleErrorsList: string[] = [];
    public isActive: boolean = false;

    constructor(browserContext: BrowserContext) {
        this.browserContext = browserContext;

        this.browserContext.on('console', (msg: ConsoleMessage) => {
            if (msg.type() === 'error') {
                this.consoleErrorsList.push(
                    `[ERROR] ${msg.text()} (URL: ${msg.location().url}, Line: ${msg.location().lineNumber})`
                );
            }
        });
    }

    public async openNewTab(): Promise<void> {
        const page = await this.browserContext.newPage();
        const browserTabSession = new BrowserTabSession(page);

        browserTabSession.active = true;
        this.browserTabSessions.push(browserTabSession);
    }

    public async dismiss(): Promise<void> {
        await this.browserContext.close();
    }
}