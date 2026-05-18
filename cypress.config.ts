import { defineConfig } from 'cypress';
import * as dotenv from "dotenv";

dotenv.config();

export default defineConfig({
  e2e: {
    baseUrl: process.env.URL ?? 'https://demo.spikerz.com',
    specPattern: 'cypress/e2e/**/*.cy.ts',
    supportFile: 'cypress/support/e2e.ts',
    chromeWebSecurity: false,
    experimentalModifyObstructiveThirdPartyCode: true,
    defaultCommandTimeout: 15_000,
    pageLoadTimeout: 120_000,
    requestTimeout: 30_000,
    responseTimeout: 30_000,
    video: true,
    screenshotOnRunFailure: true,
    allowCypressEnv: false,
    env: {
      USERNAME: process.env.USERNAME,
      PASSWORD: process.env.PASSWORD
    },
    setupNodeEvents(on) {
      on('before:browser:launch', (browser, launchOptions) => {
        if (browser.family === 'chromium') {
          launchOptions.args.push('--disable-dev-shm-usage');
          launchOptions.args.push('--disable-features=SameSiteByDefaultCookies,CookiesWithoutSameSiteMustBeSecure');
        }

        return launchOptions;
      });
    },
  },
});
