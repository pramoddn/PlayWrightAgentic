import { Page, Locator } from "@playwright/test";
import { expect } from "@playwright/test";
import { envConfig } from "../helper/env/env";
import logger from "../helper/util/logger";

export default class BasePage {
    protected page: Page;
    protected timeout: number;

    constructor(page: Page) {
        this.page = page;
        this.timeout = envConfig.getTimeout();
    }

    /**
     * Navigate to a specific URL path
     */
    async navigateTo(path: string): Promise<void> {
        const url = envConfig.getBaseUrl() + path.replace(/^\//, "");
        logger.info(`Navigating to: ${url}`);
        try {
            await this.page.goto(url, { waitUntil: "domcontentloaded", timeout: 90000 });
        } catch (error) {
            logger.warn(`Navigation timeout, continuing: ${error}`);
        }
    }

    /**
     * Navigate to base URL
     */
    async navigateToBaseUrl(): Promise<void> {
        const baseUrl = envConfig.getBaseUrl();
        logger.info(`Navigating to base URL: ${baseUrl}`);
        try {
            await this.page.goto(baseUrl, { waitUntil: "domcontentloaded", timeout: 90000 });
        } catch (error) {
            logger.warn(`Navigation timeout, continuing: ${error}`);
        }
    }

    /**
     * Wait for page to be fully loaded
     */
    async waitForPageLoad(): Promise<void> {
        await this.page.waitForLoadState("domcontentloaded");
        await this.page.waitForTimeout(500);
    }

    /**
     * Wait for element to be visible
     */
    async waitForElement(locator: Locator): Promise<void> {
        await locator.waitFor({ state: "visible", timeout: this.timeout });
    }

    /**
     * Click an element with retry logic
     */
    async click(locator: Locator, description?: string): Promise<void> {
        try {
            await this.waitForElement(locator);
            await locator.click();
            logger.info(`Clicked: ${description || "element"}`);
        } catch (error) {
            logger.error(`Failed to click element: ${description || "element"}`);
            throw error;
        }
    }

    /**
     * Fill input field
     */
    async fill(locator: Locator, text: string, description?: string): Promise<void> {
        try {
            await this.waitForElement(locator);
            await locator.fill(text);
            logger.info(`Filled: ${description || "field"} with "${text}"`);
        } catch (error) {
            logger.error(`Failed to fill element: ${description || "field"}`);
            throw error;
        }
    }

    /**
     * Type text character by character
     */
    async type(locator: Locator, text: string, description?: string): Promise<void> {
        try {
            await this.waitForElement(locator);
            await locator.type(text, { delay: 50 });
            logger.info(`Typed: ${description || "field"} with "${text}"`);
        } catch (error) {
            logger.error(`Failed to type in element: ${description || "field"}`);
            throw error;
        }
    }

    /**
     * Select an option from dropdown
     */
    async selectOption(locator: Locator, value: string, description?: string): Promise<void> {
        try {
            await this.waitForElement(locator);
            await locator.selectOption(value);
            logger.info(`Selected: ${description || "dropdown"} with value "${value}"`);
        } catch (error) {
            logger.error(`Failed to select option: ${description || "dropdown"}`);
            throw error;
        }
    }

    /**
     * Get text content of element
     */
    async getText(locator: Locator): Promise<string> {
        try {
            await this.waitForElement(locator);
            const text = await locator.textContent();
            return text?.trim() || "";
        } catch (error) {
            logger.error("Failed to get text content");
            throw error;
        }
    }

    /**
     * Get all text contents
     */
    async getAllTexts(locator: Locator): Promise<string[]> {
        try {
            return await locator.allTextContents();
        } catch (error) {
            logger.error("Failed to get all text contents");
            throw error;
        }
    }

    /**
     * Check if element is visible
     */
    async isVisible(locator: Locator): Promise<boolean> {
        try {
            return await locator.isVisible();
        } catch {
            return false;
        }
    }

    /**
     * Check if element is enabled
     */
    async isEnabled(locator: Locator): Promise<boolean> {
        try {
            return await locator.isEnabled();
        } catch {
            return false;
        }
    }

    /**
     * Get count of elements
     */
    async getElementCount(locator: Locator): Promise<number> {
        return await locator.count();
    }

    /**
     * Wait and verify element is visible
     */
    async verifyElementVisible(locator: Locator, shouldBeVisible: boolean = true): Promise<void> {
        if (shouldBeVisible) {
            await expect(locator).toBeVisible({ timeout: this.timeout });
        } else {
            await expect(locator).not.toBeVisible({ timeout: this.timeout });
        }
    }

    /**
     * Get current URL
     */
    getCurrentUrl(): string {
        return this.page.url();
    }

    /**
     * Get page title
     */
    async getPageTitle(): Promise<string> {
        return await this.page.title();
    }

    /**
     * Take screenshot
     */
    async takeScreenshot(filename: string): Promise<void> {
        await this.page.screenshot({ path: `test-results/screenshots/${filename}.png`, fullPage: true });
        logger.info(`Screenshot saved: ${filename}.png`);
    }

    /**
     * Reload page
     */
    async reloadPage(): Promise<void> {
        await this.page.reload({ waitUntil: "networkidle" });
        logger.info("Page reloaded");
    }

    /**
     * Clear browser cookies
     */
    async clearCookies(): Promise<void> {
        await this.page.context().clearCookies();
        logger.info("Cookies cleared");
    }
}
