import { defineConfig } from '@playwright/test';

export default defineConfig({

    testDir: './tests',

    timeout: 30000,

    fullyParallel: true,

    retries: 1,

    workers: 4,

    reporter: [
        ['html']
    ],

    use: {
        headless: true,
        screenshot: 'only-on-failure',
        trace: 'on-first-retry',
        video: 'retain-on-failure'
    }

});