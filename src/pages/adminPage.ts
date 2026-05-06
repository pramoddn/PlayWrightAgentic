import { Page, Locator } from "@playwright/test";
import BasePage from "./basePage";

export default class AdminPage extends BasePage {
    // ==================== LOCATORS ====================

    private userManagementTab: Locator;
    private jobTab: Locator;
    private organizationTab: Locator;
    private systemUsersHeading: Locator;
    private addUserButton: Locator;
    private usersTable: Locator;
    private userRows: Locator;
    private searchButton: Locator;
    private usernameSearchField: Locator;
    private userRoleFilter: Locator;

    // ==================== CONSTRUCTOR ====================

    constructor(page: Page) {
        super(page);

        // Tab navigation
        this.userManagementTab = page.getByRole("tab", { name: "User Management" })
            .or(page.locator("div:has-text('User Management')"));

        this.jobTab = page.getByRole("tab", { name: "Job" })
            .or(page.locator("div:has-text('Job')"));

        this.organizationTab = page.getByRole("tab", { name: "Organization" })
            .or(page.locator("div:has-text('Organization')"));

        // System Users section
        this.systemUsersHeading = page.getByRole("heading", { name: "System Users" })
            .or(page.locator("h5:has-text('System Users')"));

        this.addUserButton = page.getByRole("button", { name: /Add/i })
            .or(page.locator("button:has-text('Add')"));

        this.usersTable = page.locator("table");
        this.userRows = page.locator("table tbody tr");

        // Search and filters
        this.usernameSearchField = page.locator("input[placeholder*='Username']")
            .or(page.locator("input[name='username']"));

        this.userRoleFilter = page.locator("select")
            .or(page.locator("[role='combobox']").first());

        this.searchButton = page.getByRole("button", { name: "Search" });
    }

    // ==================== NAVIGATION ====================

    async navigateToUserManagement(): Promise<void> {
        await this.click(this.userManagementTab, "User Management tab");
        await this.waitForPageLoad();
    }

    async navigateToJobTab(): Promise<void> {
        await this.click(this.jobTab, "Job tab");
        await this.waitForPageLoad();
    }

    async navigateToOrganizationTab(): Promise<void> {
        await this.click(this.organizationTab, "Organization tab");
        await this.waitForPageLoad();
    }

    // ==================== ACTIONS ====================

    async clickAddUserButton(): Promise<void> {
        await this.click(this.addUserButton, "Add User button");
    }

    async searchByUsername(username: string): Promise<void> {
        await this.fill(this.usernameSearchField, username, "Username search field");
        await this.click(this.searchButton, "Search button");
        await this.page.waitForLoadState("domcontentloaded");
    }

    async getUserCount(): Promise<number> {
        return await this.getElementCount(this.userRows);
    }

    // ==================== GETTERS ====================

    async getAllUsernames(): Promise<string[]> {
        const cells = this.usersTable.locator("tbody tr td:nth-child(2)");
        return await this.getAllTexts(cells);
    }

    // ==================== ASSERTIONS/CHECKS ====================

    async isAdminPageDisplayed(): Promise<boolean> {
        return await this.isVisible(this.systemUsersHeading);
    }

    async isAddUserButtonVisible(): Promise<boolean> {
        return await this.isVisible(this.addUserButton);
    }

    async isUsersTableDisplayed(): Promise<boolean> {
        return await this.isVisible(this.usersTable);
    }

    async isUserManagementTabActive(): Promise<boolean> {
        return await this.isVisible(this.userManagementTab);
    }
}
