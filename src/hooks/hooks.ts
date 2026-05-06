import { BeforeAll, AfterAll, Before, After, Status, setDefaultTimeout } from "@cucumber/cucumber";
import { BrowserManager } from "../helper/browsers/browserManager";
import { fixture } from "./pageFixture";
import logger from "../helper/util/logger";
import { envConfig } from "../helper/env/env";

// Set global timeout for all steps to 60 seconds
setDefaultTimeout(60 * 1000);

BeforeAll(async function () {
    logger.info("=== Test Suite Started ===");
    logger.info(`Environment: ${envConfig.getEnv()}`);
    logger.info(`Base URL: ${envConfig.getBaseUrl()}`);
    logger.info(`Browser: ${envConfig.getBrowser()}`);
});

Before({ timeout: 60 * 1000 }, async function () {
    logger.info("\n=== New Scenario ===");
    const browser = await BrowserManager.launchBrowser();
    const context = await BrowserManager.createContext();
    const page = await context.newPage();
    fixture.page = page;
    fixture.token = undefined;

    logger.info("Browser page created and ready");
});

After(async function (scenario) {
    try {
        if (scenario.result?.status === Status.FAILED) {
            const screenshotName = scenario.pickle.name.replace(/\s+/g, "_");
            const screenshotPath = `test-results/screenshots/${screenshotName}-${Date.now()}.png`;
            await fixture.page.screenshot({ path: screenshotPath, fullPage: true });
            logger.error(`Screenshot saved: ${screenshotPath}`);
        }

        await fixture.page.close();
        logger.info("Page closed");
    } catch (error) {
        logger.error(`Error during cleanup: ${error}`);
    }
});

AfterAll({ timeout: 120 * 1000 }, async function () {
    try {
        await BrowserManager.closeBrowser();
        logger.info("=== Test Suite Completed ===\n");
    } catch (error) {
        logger.error(`Error closing browser: ${error}`);
    }
});
