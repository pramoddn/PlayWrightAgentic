import { Page, Locator } from "@playwright/test";
import BasePage from "./basePage";

export default class RecruitmentPage extends BasePage {
    // ==================== LOCATORS ====================

    private candidatesHeading: Locator;
    private candidatesTable: Locator;
    private candidateRows: Locator;
    private addCandidateButton: Locator;
    private vacanciesTab: Locator;
    private interviewsTab: Locator;
    private searchField: Locator;
    private searchButton: Locator;
    private filterByStatus: Locator;
    private candidateNameField: Locator;
    private emailField: Locator;
    private jobTitleField: Locator;
    private saveButton: Locator;
    private successMessage: Locator;

    // ==================== CONSTRUCTOR ====================

    constructor(page: Page) {
        super(page);

        // Headings
        this.candidatesHeading = page.getByRole("heading")
            .or(page.locator("h5:has-text('Candidate')"));

        // Tables
        this.candidatesTable = page.locator("table")
            .or(page.locator("[role='table']"))
            .or(page.locator(".data-table"));
        this.candidateRows = page.locator("table tbody tr")
            .or(page.locator("[role='row']"));

        // Buttons
        this.addCandidateButton = page.getByRole("button", { name: /Add/i })
            .or(page.locator("button:has-text('Add')"));

        this.vacanciesTab = page.getByRole("tab", { name: "Vacancies" })
            .or(page.locator("div:has-text('Vacancies')"));

        this.interviewsTab = page.getByRole("tab", { name: "Interviews" })
            .or(page.locator("div:has-text('Interviews')"));

        // Search
        this.searchField = page.locator("input[placeholder*='Search']")
            .or(page.locator("input[placeholder*='Name']"));

        this.searchButton = page.getByRole("button", { name: "Search" });

        this.filterByStatus = page.locator("select")
            .or(page.locator("[role='combobox']"));

        // Form fields
        this.candidateNameField = page.locator("input[name*='firstName']")
            .or(page.locator("input[placeholder*='First']"));

        this.emailField = page.locator("input[type='email']")
            .or(page.locator("input[placeholder*='Email']"));

        this.jobTitleField = page.locator("select")
            .or(page.locator("[role='combobox']").first());

        this.saveButton = page.getByRole("button", { name: "Save" })
            .or(page.locator("button:has-text('Save')"));

        this.successMessage = page.locator(".success-message")
            .or(page.locator("[role='alert']:has-text('Success')"));
    }

    // ==================== NAVIGATION ====================

    async waitForRecruitmentPageToLoad(): Promise<void> {
        try {
            await this.verifyElementVisible(this.candidatesTable);
        } catch (error) {
            // Table might take time to load, retry with longer wait
            await this.page.waitForLoadState("domcontentloaded");
            await this.page.waitForTimeout(2000);
        }
    }

    async navigateToVacancies(): Promise<void> {
        await this.click(this.vacanciesTab, "Vacancies tab");
        await this.page.waitForLoadState("domcontentloaded");
    }

    async navigateToInterviews(): Promise<void> {
        await this.click(this.interviewsTab, "Interviews tab");
        await this.page.waitForLoadState("domcontentloaded");
    }

    // ==================== ACTIONS ====================

    async clickAddCandidateButton(): Promise<void> {
        await this.click(this.addCandidateButton, "Add Candidate button");
        await this.page.waitForTimeout(500);
    }

    async searchCandidate(searchTerm: string): Promise<void> {
        await this.fill(this.searchField, searchTerm, "Search field");
        await this.click(this.searchButton, "Search button");
        await this.page.waitForLoadState("domcontentloaded");
    }

    async fillCandidateForm(data: Record<string, string>): Promise<void> {
        if (data.firstName) {
            await this.fill(this.candidateNameField, data.firstName, "First Name field");
        }
        if (data.email) {
            await this.fill(this.emailField, data.email, "Email field");
        }
        if (data.jobTitle) {
            await this.selectOption(this.jobTitleField, data.jobTitle, "Job Title field");
        }
    }

    async submitCandidateForm(): Promise<void> {
        await this.click(this.saveButton, "Save button");
        await this.page.waitForLoadState("networkidle");
    }

    async getCandidateCount(): Promise<number> {
        return await this.getElementCount(this.candidateRows);
    }

    // ==================== GETTERS ====================

    async getAllCandidateNames(): Promise<string[]> {
        const cells = this.candidatesTable.locator("tbody tr td:nth-child(2)");
        return await this.getAllTexts(cells);
    }

    // ==================== ASSERTIONS/CHECKS ====================

    async isRecruitmentPageDisplayed(): Promise<boolean> {
        return await this.isVisible(this.candidatesTable);
    }

    async isAddCandidateButtonVisible(): Promise<boolean> {
        return await this.isVisible(this.addCandidateButton);
    }

    async isSuccessMessageDisplayed(): Promise<boolean> {
        return await this.isVisible(this.successMessage);
    }

    async isCandidatesTableDisplayed(): Promise<boolean> {
        return await this.isVisible(this.candidatesTable);
    }
}
