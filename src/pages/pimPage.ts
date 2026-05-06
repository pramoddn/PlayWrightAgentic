import { Page, Locator } from "@playwright/test";
import BasePage from "./basePage";

export default class PIMPage extends BasePage {
    // ==================== LOCATORS ====================

    private employeeListHeading: Locator;
    private addEmployeeButton: Locator;
    private employeesTable: Locator;
    private employeeRows: Locator;
    private employeeNameSearchField: Locator;
    private searchButton: Locator;
    private employeeIdField: Locator;
    private firstNameField: Locator;
    private lastNameField: Locator;
    private jobTitleField: Locator;
    private departmentField: Locator;
    private hireeDateField: Locator;
    private saveButton: Locator;
    private successMessage: Locator;

    // ==================== CONSTRUCTOR ====================

    constructor(page: Page) {
        super(page);

        // Headings and main elements
        this.employeeListHeading = page.getByRole("heading")
            .or(page.locator("h5:has-text('Employee')"));

        this.addEmployeeButton = page.getByRole("button", { name: /Add/i })
            .or(page.locator("button:has-text('Add')"));

        this.employeesTable = page.locator("table");
        this.employeeRows = page.locator("table tbody tr");

        // Search
        this.employeeNameSearchField = page.locator("input[placeholder*='Employee']")
            .or(page.locator("input[name*='employee']"));

        this.searchButton = page.getByRole("button", { name: "Search" });

        // Form fields
        this.employeeIdField = page.locator("input[name*='id']");
        this.firstNameField = page.locator("input[name*='firstName']")
            .or(page.locator("input[placeholder*='First']"));

        this.lastNameField = page.locator("input[name*='lastName']")
            .or(page.locator("input[placeholder*='Last']"));

        this.jobTitleField = page.locator("select")
            .or(page.locator("[role='combobox']").first());

        this.departmentField = page.locator("select")
            .or(page.locator("[role='combobox']").nth(1));

        this.hireeDateField = page.locator("input[type='date']")
            .or(page.locator("input[placeholder*='Date']"));

        this.saveButton = page.getByRole("button", { name: "Save" })
            .or(page.locator("button:has-text('Save')"));

        this.successMessage = page.locator(".success-message")
            .or(page.locator("[role='alert']:has-text('Success')"));
    }

    // ==================== NAVIGATION ====================

    async waitForPIMPageToLoad(): Promise<void> {
        await this.verifyElementVisible(this.employeesTable);
        await this.waitForPageLoad();
    }

    // ==================== ACTIONS ====================

    async clickAddEmployeeButton(): Promise<void> {
        await this.click(this.addEmployeeButton, "Add Employee button");
        await this.page.waitForTimeout(500);
    }

    async searchByEmployeeName(name: string): Promise<void> {
        await this.fill(this.employeeNameSearchField, name, "Employee name search field");
        await this.click(this.searchButton, "Search button");
        await this.page.waitForLoadState("domcontentloaded");
    }

    async fillEmployeeForm(data: Record<string, string>): Promise<void> {
        if (data.firstName) {
            await this.fill(this.firstNameField, data.firstName, "First Name field");
        }
        if (data.lastName) {
            await this.fill(this.lastNameField, data.lastName, "Last Name field");
        }
        if (data.hireDate) {
            await this.fill(this.hireeDateField, data.hireDate, "Hire Date field");
        }
    }

    async clickSaveButton(): Promise<void> {
        await this.click(this.saveButton, "Save button");
        await this.page.waitForLoadState("domcontentloaded");
    }

    async getEmployeeCount(): Promise<number> {
        return await this.getElementCount(this.employeeRows);
    }

    // ==================== GETTERS ====================

    async getAllEmployeeNames(): Promise<string[]> {
        const cells = this.employeesTable.locator("tbody tr td:nth-child(2)");
        return await this.getAllTexts(cells);
    }

    // ==================== ASSERTIONS/CHECKS ====================

    async isPIMPageDisplayed(): Promise<boolean> {
        return await this.isVisible(this.employeesTable);
    }

    async isAddEmployeeButtonVisible(): Promise<boolean> {
        return await this.isVisible(this.addEmployeeButton);
    }

    async isSuccessMessageDisplayed(): Promise<boolean> {
        return await this.isVisible(this.successMessage);
    }

    async isEmployeesTableDisplayed(): Promise<boolean> {
        return await this.isVisible(this.employeesTable);
    }
}
