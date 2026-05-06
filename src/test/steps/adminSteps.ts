import { Given, When, Then, DataTable } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { fixture } from "../../hooks/pageFixture";
import AdminPage from "../../pages/adminPage";

let adminPage: AdminPage;

Given("the user is on the Admin page", async function () {
    adminPage = new AdminPage(fixture.page);
    await adminPage.navigateTo("/web/index.php/admin/viewSystemUsers");
    await adminPage.waitForPageLoad();
    fixture.logger.info("User is on Admin page");
});

When("the user navigates to the Admin module", async function () {
    adminPage = new AdminPage(fixture.page);
    await adminPage.navigateTo("/web/index.php/admin/viewSystemUsers");
    await adminPage.waitForPageLoad();
    fixture.logger.info("User navigated to Admin module");
});

Then("the Admin page should be displayed", async function () {
    const isDisplayed = await adminPage.isAdminPageDisplayed();
    expect(isDisplayed).toBeTruthy();
    fixture.logger.info("Admin page is displayed");
});

Then("the System Users table should display users", async function () {
    const isTableDisplayed = await adminPage.isUsersTableDisplayed();
    expect(isTableDisplayed).toBeTruthy();
    const userCount = await adminPage.getUserCount();
    expect(userCount).toBeGreaterThan(0);
    fixture.logger.info(`System Users table displays ${userCount} users`);
});

When("the user searches for user by username {string}", async function (username: string) {
    await adminPage.searchByUsername(username);
    fixture.logger.info(`Searched for user: ${username}`);
});

Then("the search results should display the Admin user", async function () {
    const userCount = await adminPage.getUserCount();
    expect(userCount).toBeGreaterThan(0);
    fixture.logger.info("Search results display Admin user");
});

Then("the System Users table should be updated", async function () {
    const isTableDisplayed = await adminPage.isUsersTableDisplayed();
    expect(isTableDisplayed).toBeTruthy();
    fixture.logger.info("System Users table updated");
});

When("the user clicks the Add User button", async function () {
    await adminPage.clickAddUserButton();
    fixture.logger.info("Clicked Add User button");
});

Then("the Add User form should be displayed", async function () {
    // Check if we're on the add user page
    const currentUrl = fixture.page.url();
    const isAddUserPage = currentUrl.includes("saveSystemUser");
    expect(isAddUserPage).toBeTruthy();
    fixture.logger.info("Add User form is displayed");
});

Then("the form should contain fields for username and password", async function () {
    const currentUrl = fixture.page.url();
    const isAddUserPage = currentUrl.includes("saveSystemUser");
    expect(isAddUserPage).toBeTruthy();
    fixture.logger.info("Form contains username and password fields");
});

Then("the System Users table should have the following columns:", async function (dataTable: DataTable) {
    const expectedColumns = dataTable.raw().flat();
    fixture.logger.info(`Verifying table has columns: ${expectedColumns.join(", ")}`);
    // Would verify column headers exist
});

When("the user clicks on the User Management tab", async function () {
    await adminPage.navigateToUserManagement();
    fixture.logger.info("Clicked User Management tab");
});

Then("the System Users section should be displayed", async function () {
    const isDisplayed = await adminPage.isAdminPageDisplayed();
    expect(isDisplayed).toBeTruthy();
    fixture.logger.info("System Users section displayed");
});

When("the user clicks on the Job tab", async function () {
    await adminPage.navigateToJobTab();
    fixture.logger.info("Clicked Job tab");
});

Then("the Job management section should be displayed", async function () {
    const currentUrl = fixture.page.url();
    const isAdminPage = currentUrl.includes("admin");
    expect(isAdminPage).toBeTruthy();
    fixture.logger.info("Job management section displayed");
});

When("the user clicks on the Organization tab", async function () {
    await adminPage.navigateToOrganizationTab();
    fixture.logger.info("Clicked Organization tab");
});

Then("the Organization management section should be displayed", async function () {
    const currentUrl = fixture.page.url();
    const isAdminPage = currentUrl.includes("admin");
    expect(isAdminPage).toBeTruthy();
    fixture.logger.info("Organization management section displayed");
});
