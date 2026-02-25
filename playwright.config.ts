import { defineConfig } from '@playwright/test';
import path from "path";
import dotenv from 'dotenv';

const ENV = process.env.ENV || 'dev';
dotenv.config({ path: path.resolve(__dirname, `.env.${ENV}`) });
dotenv.config({ path: path.resolve(__dirname, '.browser-setups'), override: true });

export default defineConfig({
    globalSetup: require.resolve('./global-setup'),
    globalTeardown: require.resolve('./global-teardown'),
    workers: 1,

    reporter: [
        ['list'],
        ['allure-playwright']
    ],

    use: {
        headless: true,
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
        trace: 'on-first-retry'
    },

    projects: [
        {
            name: 'ui',
            testDir: 'src/tests/ui',
        },
        {
            name: 'api',
            testDir: 'src/tests/api',
        },
    ]
});