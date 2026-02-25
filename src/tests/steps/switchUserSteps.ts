import {TestKeyword} from "../../helpers/utils/testKeyword";
import {BaseSteps} from "./baseSteps";
import {test} from "@playwright/test";
import {BrowserSessions} from "../../helpers/web-engine/browserSessions";
import {BackofficeUserRole} from "../../helpers/models/user/backofficeUserRole";
import {StorefrontUserRole} from "../../helpers/models/user/storefrontUserRole";

export class SwitchUserSteps extends BaseSteps {

    constructor(private readonly browserSessions: BrowserSessions,
                store: Map<TestKeyword, any>) {
        super(store);
    }

    async switchToBackofficeAdmin() {
        await test.step('Switch to Backoffice cockpit Admin user.', async () => {
            await this.browserSessions.setBrowserSessionActive(BackofficeUserRole.ADMIN);
        });
    }

    async switchToStorefrontShopper() {
        await test.step('Switch to Storefront cockpit Shopper user.', async () => {
            await this.browserSessions.setBrowserSessionActive(StorefrontUserRole.SHOPPER);
        });
    }

    async switchToStorefrontGuest() {
        await test.step('Switch to Storefront cockpit guest user.', async () => {
            await this.browserSessions.setBrowserSessionActive(StorefrontUserRole.GUEST);
        });
    }
}