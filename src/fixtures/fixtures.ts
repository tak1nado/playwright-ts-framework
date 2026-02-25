import {test as base, expect, APIRequestContext, request as playwrightRequest, Page} from '@playwright/test';
import {TestKeyword} from '../helpers/utils/testKeyword';

import {StudentRegistrationPage} from '../pages/studentRegistrationPage';
import {StudentRegistrationFormModal} from '../pages/studentRegistrationFormModal';
import {StudentRegistrationFormSteps} from '../tests/steps/studentRegistrationFormSteps';
import {DataGeneratorSteps} from "../tests/steps/dataGeneratorSteps";
import {RandomUtils} from "../helpers/utils/randomUtils";
import {StudentsManager} from "../helpers/managers/studentsManager";
import {ApiSteps} from "../tests/steps/apiSteps";
import {BookingsControllerApi} from "../helpers/api/controllers/bookingsControllerApi";
import {BookingActions} from "../helpers/api/actions/bookingActions";
import {BookingsManager} from "../helpers/managers/bookingManager";
import {UsersManager} from "../helpers/managers/usersManager";
import {BackofficeCockpit} from "../helpers/models/cockpit/backofficeCockpit";
import {StorefrontCockpit} from "../helpers/models/cockpit/storefrontCockpit";
import {BackofficeUserRole} from "../helpers/models/user/backofficeUserRole";
import {credentials} from "../config/credentials";
import {StorefrontUserRole} from "../helpers/models/user/storefrontUserRole";
import {UserSessions} from "../helpers/user-engine/userSessions";
import {AuthActions} from "../helpers/api/actions/authActions";
import {BrowserSetups} from "../helpers/web-engine/browserSetups";
import {BrowserSessions} from "../helpers/web-engine/browserSessions";
import {AuthenticationControllerApi} from "../helpers/api/controllers/authenticationControllerApi";
import {SwitchUserSteps} from "../tests/steps/switchUserSteps";

/* =======================
   TYPES
======================= */

type WorkerFixtures = {
    /* ---------- API ---------- */
    api: APIRequestContext;

    /* ---------- STORE ---------- */
    store: Map<TestKeyword, any>;

    /* ---------- UTILS ---------- */
    randomUtils: RandomUtils;

    /* ---------- API WRAPPERS ---------- */
    bookingsApi: BookingsControllerApi;
    authApi: AuthenticationControllerApi;

    /* ---------- ACTIONS ---------- */
    authActions: AuthActions;

    /* ---------- MANAGERS ---------- */
    studentsManager: StudentsManager;
    bookingsManager: BookingsManager;
    usersManager: UsersManager;

    /* ---------- ENGINE AND SETUPS ---------- */
    browserSetups: BrowserSetups;
    browserSessions: BrowserSessions;
    userSessions: UserSessions;

    /* ---------- PROJECT ---------- */
    backofficeCockpit: BackofficeCockpit;
    storefrontCockpit: StorefrontCockpit;
};

type TestFixtures = {

    /* ---------- PAGE OBJECTS ---------- */
    studentRegistrationPage: StudentRegistrationPage;
    studentRegistrationFormModal: StudentRegistrationFormModal;

    /* ---------- STEPS ---------- */
    studentRegistrationFormSteps: StudentRegistrationFormSteps;
    dataGeneratorSteps: DataGeneratorSteps;
    switchUserSteps: SwitchUserSteps;
    apiSteps: ApiSteps;

    /* ---------- API WRAPPERS ---------- */
    bookingActions: BookingActions;
};

/* =======================
   FIXTURES
======================= */

export const test = base.extend<TestFixtures, WorkerFixtures>({
    // =====================
    // TEST FIXTURES
    // =====================
    /* ---------- PAGE OBJECTS ---------- */
    page: async ({ browserSessions }, use) => {
        const lazyPage = new Proxy({} as Page, {
            get: (_target, prop) => {
                const tabSession = browserSessions.getActiveBrowserTabSession();
                const actualPage = tabSession.page;

                const value = Reflect.get(actualPage, prop);
                return typeof value === 'function' ? value.bind(actualPage) : value;
            }
        });

        await use(lazyPage);
    },
    studentRegistrationPage: async ({page}, use) => {
        await use(new StudentRegistrationPage(page));
    },
    studentRegistrationFormModal: async ({page}, use) => {
        await use(new StudentRegistrationFormModal(page));
    },

    /* ---------- STEP DEFS ---------- */
    studentRegistrationFormSteps: async (
        {studentRegistrationPage, studentRegistrationFormModal, store},
        use
    ) => {
        const steps = new StudentRegistrationFormSteps(
            studentRegistrationPage,
            studentRegistrationFormModal,
            store
        );
        await use(steps);
    },
    apiSteps: async ({bookingActions, store}, use) => {
        await use(new ApiSteps(bookingActions, store));
    },

    dataGeneratorSteps: async ({studentsManager, store}, use) => {
        const steps = new DataGeneratorSteps(studentsManager, store);
        await use(steps);
    },

    switchUserSteps: async ({browserSessions, store}, use) => {
        const steps = new SwitchUserSteps(browserSessions, store);
        await use(steps);
    },

    // =====================
    // WORKER FIXTURES
    // =====================

    /* ---------- API ---------- */
    api: [
        async ({}, use) => {
            const workerApiContext = await playwrightRequest.newContext({
                baseURL: process.env.REST_API_BASE_URL,
            });
            await use(workerApiContext);

            await workerApiContext.dispose();
        },
        {scope: 'worker'},
    ],

    /* ---------- STORE ---------- */
    store: [
        async ({}, use) => {
            const store = new Map<TestKeyword, any>();
            await use(store);
            store.clear();
        },
        {scope: 'worker'},
    ],

    /* ---------- UTILS ---------- */
    randomUtils: [
        async ({}, use) => {
            const utils = new RandomUtils();
            await use(utils);
        },
        {scope: 'worker'},
    ],

    /* ---------- COCKPITS ---------- */
    backofficeCockpit: [
        async ({}, use) => {
            const cockpit = new BackofficeCockpit(
                process.env.BACKOFFICE_BASE_URL!,
            );
            await use(cockpit);
        },
        {scope: 'worker'},
    ],
    storefrontCockpit: [
        async ({}, use) => {
            const cockpit = new StorefrontCockpit(
                process.env.STOREFRONT_BASE_URL!,
            );
            await use(cockpit);
        },
        {scope: 'worker'},
    ],

    /* ---------- API WRAPPERS---------- */
    bookingsApi: [
        async ({api}, use) => {
            await use(new BookingsControllerApi(api));
        },
        {scope: 'worker'},
    ],
    authApi: [
        async ({api}, use) => {
            await use(new AuthenticationControllerApi(api));
        },
        {scope: 'worker'},
    ],

    /* ---------- API ACTIONS---------- */
    authActions: [
        async ({usersManager, authApi}, use) => {
            await use(new AuthActions(usersManager, authApi));
        },
        {scope: 'worker'}
    ],
    bookingActions: async ({bookingsManager, bookingsApi}, use) => {
        await use(new BookingActions(bookingsManager, bookingsApi));
    },

    /* ---------- MANAGER ---------- */
    usersManager: [
        async ({backofficeCockpit, storefrontCockpit}, use) => {
            const manager = new UsersManager();
            manager.createInstance(
                BackofficeUserRole.ADMIN,
                credentials.BACKOFFICE_ADMIN.username,
                credentials.BACKOFFICE_ADMIN.password,
                backofficeCockpit
            );

            manager.createInstance(
                StorefrontUserRole.GUEST,
                "",
                "",
                storefrontCockpit
            );
            await use(manager);
        },
        {scope: 'worker'},
    ],
    studentsManager: [
        async ({randomUtils}, use) => {
            const manager = new StudentsManager(randomUtils);
            await use(manager);
        },
        {scope: 'worker'},
    ],
    bookingsManager: [
        async ({randomUtils, bookingsApi, userSessions}, use) => {
            const manager = new BookingsManager(randomUtils, bookingsApi);

            await use(manager);

            console.log(`[WORKER TEARDOWN] Starting global cleanup for bookings...`);

            try {
                const adminSession = userSessions.getUserSessionByRole(BackofficeUserRole.ADMIN);
                if (adminSession && adminSession.token) {
                    console.log(`[CLEANUP] Worker teardown: deleting bookings...`);
                    manager.deleteAllBookings(adminSession);
                    console.log(`[WORKER TEARDOWN] Successfully deleted ${manager.getAllBookings().length} bookings.`);
                } else {
                    console.error(`[WORKER TEARDOWN] Cleanup failed: Admin session not found.`);
                }
            } catch (error) {
                console.error(`[WORKER TEARDOWN] Error during bookings cleanup:`, error);
            }
        },
        {scope: 'worker'},
    ],

    /* ---------- ENGINE & CONFIG ---------- */
    browserSetups: [
        async ({}, use) => {
            const setups = new BrowserSetups(
                process.env.HUB_URL || "",
                process.env.BROWSER_NAME || "chrome",
                process.env.HEADLESS || "true"
            );
            await use(setups);
        },
        {scope: 'worker'}
    ],

    userSessions: [
        async ({usersManager, authActions}, use) => {
            const sessions = new UserSessions(usersManager);
            console.log('[WORKER SETUP] Logging in as Global Admin...');
            await authActions.loginAs(sessions.getUserSessionByRole(BackofficeUserRole.ADMIN));
            await use(sessions);
        },
        {scope: 'worker'}
    ],

    browserSessions: [
        async ({userSessions, browserSetups}, use) => {
            const engine = new BrowserSessions(userSessions, browserSetups);
            await use(engine);

            console.log('[WORKER TEARDOWN] Closing all browsers and sessions...');
            await engine.dismissAll();
        },
        {scope: 'worker'}
    ],
});

/* =========================
   GLOBAL HOOKS
========================= */
test.afterEach(async ({browserSessions, studentsManager, bookingsManager, usersManager}, testInfo) => {
    /* =========================
        AUTO CLEANUP
    ========================= */
    studentsManager.unpickThreadStudents();
    console.debug('[CLEANUP] Thread students cleared');
    bookingsManager.unpickThreadBookings();
    console.debug('[CLEANUP] Thread bookings cleared');
    usersManager.unpickScopedUsers();
    console.debug('[CLEANUP] Thread users cleared');

    const activeSession = browserSessions.getActiveBrowserSession();
    if (testInfo.status !== testInfo.expectedStatus && activeSession) {
        const activeTab = activeSession.browserTabSessions.find(t => t.active);
        await testInfo.attach('Test metadata', {
            body: JSON.stringify(testInfo.annotations, null, 2),
            contentType: 'application/json',
        });

        if (activeSession.consoleErrorsList.length > 0) {
            await testInfo.attach('Browser Console Errors', {
                body: activeSession.consoleErrorsList.join('\n'),
                contentType: 'text/plain',
            });
        }

        if (activeTab) {
            /* =========================
               SCREENSHOT
            ========================= */
            await testInfo.attach('Failure screenshot', {
                body: await activeTab.page.screenshot({fullPage: true}),
                contentType: 'image/png',
            });

            /* =========================
               PAGE URL
            ========================= */
            await testInfo.attach('Page URL', {
                body: activeTab.page.url(),
                contentType: 'text/plain',
            });
        }
    }
});

export {expect};