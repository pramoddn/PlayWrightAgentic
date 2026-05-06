import { Page, Locator } from "@playwright/test";
import BasePage from "./basePage";

export default class LeavePage extends BasePage {
    // ==================== LOCATORS ====================

    private leaveListHeading: Locator;
    private applyLeaveButton: Locator;
    private assignLeaveButton: Locator;
    private leaveRequestsTable: Locator;
    private leaveRows: Locator;
    private leaveTypeField: Locator;
    private fromDateField: Locator;
    private toDateField: Locator;
    private commentField: Locator;
    private applyButton: Locator;
    private successMessage: Locator;
    private filterByStatus: Locator;
    private searchButton: Locator;

    // ==================== CONSTRUCTOR ====================

    constructor(page: Page) {
        super(page);

        // Headings and buttons
        this.leaveListHeading = page.getByRole("heading")
            .or(page.locator("h5:has-text('Leave')"));

        this.applyLeaveButton = page.getByRole("button", { name: /Apply/i })
            .or(page.locator("button:has-text('Apply Leave')"));

        this.assignLeaveButton = page.getByRole("button", { name: /Assign/i })
            .or(page.locator("button:has-text('Assign Leave')"));

        // Table
        this.leaveRequestsTable = page.locator("table");
        this.leaveRows = page.locator("table tbody tr");

        // Form fields
        this.leaveTypeField = page.locator("select")
            .or(page.locator("[role='combobox']").first());

        this.fromDateField = page.locator("input[placeholder*='From']")
            .or(page.locator("input[type='date']").first());

        this.toDateField = page.locator("input[placeholder*='To']")
            .or(page.locator("input[type='date']").nth(1));

        this.commentField = page.locator("textarea")
            .or(page.locator("input[placeholder*='Comment']"));

        this.applyButton = page.getByRole("button", { name: "Apply" })
            .or(page.locator("button:has-text('Apply')"));

        this.successMessage = page.locator(".success-message")
            .or(page.locator("[role='alert']:has-text('Success')"));

        this.filterByStatus = page.locator("select")
            .or(page.locator("[role='combobox']").nth(1));

        this.searchButton = page.getByRole("button", { name: "Search" });
    }

    // ==================== NAVIGATION ====================

    async waitForLeavePageToLoad(): Promise<void> {
        await this.verifyElementVisible(this.leaveRequestsTable);
        await this.waitForPageLoad();
    }

    // ==================== ACTIONS ====================

    async clickApplyLeaveButton(): Promise<void> {
        await this.click(this.applyLeaveButton, "Apply Leave button");
        await this.page.waitForTimeout(500);
    }

    async clickAssignLeaveButton(): Promise<void> {
        await this.click(this.assignLeaveButton, "Assign Leave button");
        await this.page.waitForTimeout(500);
    }

    async fillLeaveForm(data: Record<string, string>): Promise<void> {
        if (data.leaveType) {
            await this.selectOption(this.leaveTypeField, data.leaveType, "Leave Type field");
        }
        if (data.fromDate) {
            await this.fill(this.fromDateField, data.fromDate, "From Date field");
        }
        if (data.toDate) {
            await this.fill(this.toDateField, data.toDate, "To Date field");
        }
        if (data.comment) {
            await this.fill(this.commentField, data.comment, "Comment field");
        }
    }

    async submitLeaveApplication(): Promise<void> {
        await this.click(this.applyButton, "Apply button");
        await this.page.waitForLoadState("networkidle");
    }

    async getLeaveRequestCount(): Promise<number> {
        return await this.getElementCount(this.leaveRows);
    }

    // ==================== GETTERS ====================

    async getAllLeaveTypes(): Promise<string[]> {
        const cells = this.leaveRequestsTable.locator("tbody tr td:nth-child(2)");
        return await this.getAllTexts(cells);
    }

    // ==================== ASSERTIONS/CHECKS ====================

    async isLeavePageDisplayed(): Promise<boolean> {
        return await this.isVisible(this.leaveRequestsTable);
    }

    async isApplyLeaveButtonVisible(): Promise<boolean> {
        return await this.isVisible(this.applyLeaveButton);
    }

    async isSuccessMessageDisplayed(): Promise<boolean> {
        return await this.isVisible(this.successMessage);
    }

    async isLeaveTableDisplayed(): Promise<boolean> {
        return await this.isVisible(this.leaveRequestsTable);
    }
}
