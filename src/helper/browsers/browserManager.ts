import { Browser, chromium, firefox, webkit, BrowserContext } from "@playwright/test";
import { envConfig } from "../env/env";
import logger from "../util/logger";

export class BrowserManager {
    private static browser: Browser | null = null;
    private static context: BrowserContext | null = null;

    static async launchBrowser(): Promise<Browser> {
        if (BrowserManager.browser) {
            return BrowserManager.browser;
        }

        const browserType = envConfig.getBrowser().toLowerCase();
        logger.info(`Launching ${browserType} browser`);

        const launchOptions = {
            headless: envConfig.getHeadless(),
            slowMo: envConfig.getSlowMo(),
        };

        switch (browserType) {
            case "firefox":
                BrowserManager.browser = await firefox.launch(launchOptions);
                break;
            case "webkit":
                BrowserManager.browser = await webkit.launch(launchOptions);
                break;
            case "chromium":
            default:
                BrowserManager.browser = await chromium.launch(launchOptions);
        }

        logger.info(`${browserType} browser launched successfully`);
        return BrowserManager.browser;
    }

    static async createContext(): Promise<BrowserContext> {
        if (!BrowserManager.browser) {
            await BrowserManager.launchBrowser();
        }

        BrowserManager.context = await BrowserManager.browser!.newContext({
            viewport: { width: 1920, height: 1080 },
        });

        logger.info("Browser context created");
        return BrowserManager.context;
    }

    static async closeBrowser(): Promise<void> {
        if (BrowserManager.context) {
            await BrowserManager.context.close();
            logger.info("Browser context closed");
        }

        if (BrowserManager.browser) {
            await BrowserManager.browser.close();
            logger.info("Browser closed");
        }

        BrowserManager.browser = null;
        BrowserManager.context = null;
    }

    static getContext(): BrowserContext | null {
        return BrowserManager.context;
    }
}
