import { Page, Locator } from "@playwright/test";
import BasePage from "./basePage";

export default class LoginPage extends BasePage {
    // ==================== LOCATORS ====================

    private usernameInput: Locator;
    private passwordInput: Locator;
    private loginButton: Locator;
    private forgotPasswordLink: Locator;
    private errorMessage: Locator;
    private usernameHint: Locator;
    private passwordHint: Locator;

    // ==================== CONSTRUCTOR ====================

    constructor(page: Page) {
        super(page);

        // Initialize locators with self-healing fallbacks
        this.usernameInput = page.getByRole("textbox", { name: "Username" })
            .or(page.locator("input[name='username']"))
            .or(page.locator("[data-testid='username-input']"));

        this.passwordInput = page.getByRole("textbox", { name: "Password" })
            .or(page.locator("input[name='password']"))
            .or(page.locator("[data-testid='password-input']"));

        this.loginButton = page.getByRole("button", { name: "Login" })
            .or(page.locator("button[type='submit']"))
            .or(page.locator("[data-testid='login-button']"));

        this.forgotPasswordLink = page.getByText("Forgot your password?")
            .or(page.locator("a:has-text('Forgot your password?')"));

        this.errorMessage = page.locator(".error-message")
            .or(page.locator("[role='alert']"))
            .or(page.locator(".ant-message-error"));

        this.usernameHint = page.locator("p:has-text('Username')");
        this.passwordHint = page.locator("p:has-text('Password')");
    }

    // ==================== NAVIGATION ====================

    async navigateToLoginPage(): Promise<void> {
        await this.navigateToBaseUrl();
        await this.waitForPageLoad();
    }

    // ==================== ACTIONS ====================

    async login(username: string, password: string): Promise<void> {
        await this.fill(this.usernameInput, username, "Username field");
        await this.fill(this.passwordInput, password, "Password field");
        await this.click(this.loginButton, "Login button");
        await this.page.waitForURL(new RegExp("/dashboard|/web"), { timeout: 60000 }).catch(() => {});
        await this.page.waitForLoadState("domcontentloaded").catch(() => {});
    }

    async enterUsername(username: string): Promise<void> {
        await this.fill(this.usernameInput, username, "Username field");
    }

    async enterPassword(password: string): Promise<void> {
        await this.fill(this.passwordInput, password, "Password field");
    }

    async clickLoginButton(): Promise<void> {
        await this.click(this.loginButton, "Login button");
        await this.page.waitForURL(new RegExp("/dashboard|/web"), { timeout: 60000 }).catch(() => {});
        await this.page.waitForLoadState("domcontentloaded").catch(() => {});
    }

    async clickForgotPasswordLink(): Promise<void> {
        await this.click(this.forgotPasswordLink, "Forgot password link");
    }

    // ==================== GETTERS ====================

    async getErrorMessage(): Promise<string> {
        return await this.getText(this.errorMessage);
    }

    async getUsernameHint(): Promise<string> {
        return await this.getText(this.usernameHint);
    }

    async getPasswordHint(): Promise<string> {
        return await this.getText(this.passwordHint);
    }

    // ==================== ASSERTIONS/CHECKS ====================

    async isLoginPageDisplayed(): Promise<boolean> {
        return await this.isVisible(this.loginButton);
    }

    async isErrorMessageDisplayed(): Promise<boolean> {
        return await this.isVisible(this.errorMessage);
    }

    async isForgotPasswordLinkVisible(): Promise<boolean> {
        return await this.isVisible(this.forgotPasswordLink);
    }

    async isUsernameFieldEmpty(): Promise<boolean> {
        const value = await this.usernameInput.inputValue();
        return value === "";
    }

    async isPasswordFieldEmpty(): Promise<boolean> {
        const value = await this.passwordInput.inputValue();
        return value === "";
    }
}
