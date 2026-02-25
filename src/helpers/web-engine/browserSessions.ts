import {Browser} from "playwright";
import {UserRole} from "../models/user/userRole";
import {BrowserSession} from "./browserSession";
import {UserSessions} from "../user-engine/userSessions";
import {BrowserContext, chromium} from "@playwright/test";
import {BrowserTabSession} from "./browserTabSession";
import {BrowserInfo} from "./browserInfo";
import {BrowserSetups} from "./browserSetups";


export class BrowserSessions {
    private browser?: Browser;
    private readonly sessionsMap: Map<UserRole, BrowserSession> = new Map();

    constructor(
        private readonly userSessions: UserSessions,
        private readonly browserTestSetups: BrowserSetups
    ) {}

    private async initBrowserSession(hubUrl: string | null, browserName: string, headless: boolean, userRole: UserRole): Promise<void> {
        if (!this.browser) {
            if (browserName.toLowerCase() === 'chrome') {
                if (hubUrl) {
                    this.browser = await chromium.connect(hubUrl);
                } else {
                    this.browser = await chromium.launch({ headless });
                }
            }
        }

        if (!this.browser) throw new Error(`Failed to launch or connect to ${browserName}`);

        const context = await this.browser.newContext({
            viewport: { width: 1920, height: 1080 }
        });

        const browserSession = new BrowserSession(context);
        this.sessionsMap.set(userRole, browserSession);

        await browserSession.openNewTab();
    }

    public async setBrowserSessionActive(userRole: UserRole): Promise<void> {
        const setups = this.browserTestSetups;

        if (!this.sessionsMap.has(userRole)) {
            await this.initBrowserSession(setups.hubUrl, setups.browserName, setups.headless, userRole);
        }

        this.sessionsMap.forEach(session => session.isActive = false);

        const currentSession = this.sessionsMap.get(userRole)!;
        currentSession.isActive = true;
        this.userSessions.setActiveUserSession(userRole);

        // const cookies = await currentSession.browserContext.cookies();
        // this.userSessions.getActiveUserSession()?.setCookies(cookies);
    }

    public getActiveBrowserSessionContext(): BrowserContext | null {
        return this.getActiveBrowserSession()?.browserContext || null;
    }

    public getActiveBrowserSession(): BrowserSession | null {
        return Array.from(this.sessionsMap.values()).find(s => s.isActive) || null;
    }

    public getActiveBrowserTabSession(): BrowserTabSession {
        const activeSession = this.getActiveBrowserSession();
        if (!activeSession) {
            throw new Error("No active browser sessions found in current worker");
        }

        const activeTab = activeSession.browserTabSessions.find(t => t.active);
        if (!activeTab) {
            throw new Error("There are no active browser tabs");
        }

        return activeTab;
    }

    public async dismissAll(): Promise<void> {
        for (const session of this.sessionsMap.values()) {
            await session.dismiss();
        }
        this.sessionsMap.clear();

        if (this.browser) {
            await this.browser.close();
        }
    }

    public getBrowserInfo(): BrowserInfo | null {
        if (!this.browser) return null;
        return new BrowserInfo(
            this.browser.browserType().name(),
            this.browser.version()
        );
    }
}