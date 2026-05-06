import { Page, Locator } from "@playwright/test";
import BasePage from "./basePage";

export default class DashboardPage extends BasePage {
    // ==================== LOCATORS ====================

    private adminLink: Locator;
    private pimLink: Locator;
    private leaveLink: Locator;
    private recruitmentLink: Locator;
    private myInfoLink: Locator;
    private dashboardHeading: Locator;
    private timeAtWorkWidget: Locator;
    private myActionsWidget: Locator;
    private quickLaunchSection: Locator;
    private buzzFeedSection: Locator;
    private userProfileDropdown: Locator;
    private logoutLink: Locator;
    private punchInButton: Locator;
    private punchOutButton: Locator;

    // ==================== CONSTRUCTOR ====================

    constructor(page: Page) {
        super(page);

        // Navigation links
        this.adminLink = page.getByRole("link", { name: "Admin" })
            .or(page.locator("a:has-text('Admin')"));

        this.pimLink = page.getByRole("link", { name: "PIM" })
            .or(page.locator("a:has-text('PIM')"));

        this.leaveLink = page.getByRole("link", { name: "Leave" })
            .or(page.locator("a:has-text('Leave')"));

        this.recruitmentLink = page.getByRole("link", { name: "Recruitment" })
            .or(page.locator("a:has-text('Recruitment')"));

        this.myInfoLink = page.getByRole("link", { name: "My Info" })
            .or(page.locator("a:has-text('My Info')"));

        // Dashboard elements
        this.dashboardHeading = page.getByRole("heading", { name: "Dashboard" })
            .or(page.locator("h6:has-text('Dashboard')"));

        this.timeAtWorkWidget = page.locator("div:has-text('Time at Work')")
            .or(page.locator("[data-testid='time-at-work']"));

        this.myActionsWidget = page.locator("div:has-text('My Actions')")
            .or(page.locator("[data-testid='my-actions']"));

        this.quickLaunchSection = page.locator("div:has-text('Quick Launch')")
            .or(page.locator("[data-testid='quick-launch']"));

        this.buzzFeedSection = page.locator("div:has-text('Buzz Latest Posts')")
            .or(page.locator("[data-testid='buzz-feed']"));

        // Profile and logout
        this.userProfileDropdown = page.locator("[data-testid='userProfileDropdown']")
            .or(page.locator("button:has(img[alt='profile picture'])"))
            .or(page.locator(".oxd-userdropdown"))
            .first();

        this.logoutLink = page.getByRole("link", { name: "Logout" })
            .or(page.locator("a:has-text('Logout')"));

        this.punchInButton = page.getByRole("button", { name: /Punch In/i })
            .or(page.locator("button:has-text('Punch In')"));

        this.punchOutButton = page.getByRole("button", { name: /Punch Out/i })
            .or(page.locator("button:has-text('Punch Out')"));
    }

    // ==================== NAVIGATION ====================

    async waitForDashboardToLoad(): Promise<void> {
        await this.verifyElementVisible(this.dashboardHeading);
        await this.waitForPageLoad();
    }

    // ==================== ACTIONS ====================

    async navigateToAdmin(): Promise<void> {
        await this.click(this.adminLink, "Admin link");
        await this.page.waitForURL(/\/admin/, { timeout: 60000 }).catch(() => {});
        await this.page.waitForLoadState("domcontentloaded");
    }

    async navigateToPIM(): Promise<void> {
        await this.click(this.pimLink, "PIM link");
        await this.page.waitForURL(/\/pim/, { timeout: 60000 }).catch(() => {});
        await this.page.waitForLoadState("domcontentloaded");
    }

    async navigateToLeave(): Promise<void> {
        await this.click(this.leaveLink, "Leave link");
        await this.page.waitForURL(/\/leave/, { timeout: 60000 }).catch(() => {});
        await this.page.waitForLoadState("domcontentloaded");
    }

    async navigateToRecruitment(): Promise<void> {
        await this.click(this.recruitmentLink, "Recruitment link");
        await this.page.waitForURL(/\/recruitment/, { timeout: 60000 }).catch(() => {});
        await this.page.waitForLoadState("domcontentloaded");
    }

    async navigateToMyInfo(): Promise<void> {
        await this.click(this.myInfoLink, "My Info link");
        await this.page.waitForURL(/\/myinfo|viewMyDetails/, { timeout: 60000 }).catch(() => {});
        await this.page.waitForLoadState("domcontentloaded");
    }

    async openProfileDropdown(): Promise<void> {
        await this.click(this.userProfileDropdown, "User profile dropdown");
    }

    async logout(): Promise<void> {
        await this.openProfileDropdown();
        await this.page.waitForTimeout(500);
        await this.click(this.logoutLink, "Logout link");
        await this.page.waitForURL(/login/, { timeout: 60000 }).catch(() => {});
        await this.page.waitForLoadState("domcontentloaded");
    }

    async punchIn(): Promise<void> {
        await this.click(this.punchInButton, "Punch In button");
    }

    async punchOut(): Promise<void> {
        await this.click(this.punchOutButton, "Punch Out button");
    }

    // ==================== GETTERS ====================

    async getQuickLaunchButtons(): Promise<string[]> {
        return await this.getAllTexts(this.quickLaunchSection.locator("button"));
    }

    // ==================== ASSERTIONS/CHECKS ====================

    async isDashboardDisplayed(): Promise<boolean> {
        return await this.isVisible(this.dashboardHeading);
    }

    async isTimeAtWorkWidgetVisible(): Promise<boolean> {
        return await this.isVisible(this.timeAtWorkWidget);
    }

    async isMyActionsWidgetVisible(): Promise<boolean> {
        return await this.isVisible(this.myActionsWidget);
    }

    async isQuickLaunchSectionVisible(): Promise<boolean> {
        return await this.isVisible(this.quickLaunchSection);
    }

    async isBuzzFeedVisible(): Promise<boolean> {
        return await this.isVisible(this.buzzFeedSection);
    }

    async isPunchInButtonVisible(): Promise<boolean> {
        return await this.isVisible(this.punchInButton);
    }

    async isPunchOutButtonVisible(): Promise<boolean> {
        return await this.isVisible(this.punchOutButton);
    }
}
