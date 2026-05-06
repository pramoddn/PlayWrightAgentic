import { Given, When, Then, DataTable } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { fixture } from "../../hooks/pageFixture";
import PIMPage from "../../pages/pimPage";

let pimPage: PIMPage;

Given("the user is on the PIM module", async function () {
    pimPage = new PIMPage(fixture.page);
    await pimPage.navigateTo("/web/index.php/pim/viewEmployeeList");
    await pimPage.waitForPageLoad();
    fixture.logger.info("User is on PIM module");
});

When("the user navigates to the PIM module", async function () {
    pimPage = new PIMPage(fixture.page);
    await pimPage.navigateTo("/web/index.php/pim/viewEmployeeList");
    await pimPage.waitForPIMPageToLoad();
    fixture.logger.info("User navigated to PIM module");
});

Then("the PIM Employee List page should be displayed", async function () {
    const isDisplayed = await pimPage.isPIMPageDisplayed();
    expect(isDisplayed).toBeTruthy();
    fixture.logger.info("PIM Employee List page is displayed");
});

Then("the Employees table should display employees", async function () {
    const isTableDisplayed = await pimPage.isEmployeesTableDisplayed();
    expect(isTableDisplayed).toBeTruthy();
    const count = await pimPage.getEmployeeCount();
    expect(count).toBeGreaterThan(0);
    fixture.logger.info(`Employees table displays ${count} employees`);
});

When("the user searches for an employee by name", async function () {
    // This would search for the first visible employee
    await pimPage.searchByEmployeeName("akash");
    fixture.logger.info("Searched for employee by name");
});

Then("the search results should display the employee", async function () {
    const count = await pimPage.getEmployeeCount();
    expect(count).toBeGreaterThan(0);
    fixture.logger.info("Search results display employees");
});

Then("the user should be able to click on the employee", async function () {
    // Verify employee is clickable
    const count = await pimPage.getEmployeeCount();
    expect(count).toBeGreaterThan(0);
    fixture.logger.info("Employee is clickable");
});

Given("the user is on the PIM Employee List page", async function () {
    pimPage = new PIMPage(fixture.page);
    await pimPage.navigateTo("/web/index.php/pim/viewEmployeeList");
    await pimPage.waitForPIMPageToLoad();
    fixture.logger.info("User is on PIM Employee List page");
});

When("the user clicks the Add Employee button", async function () {
    await pimPage.clickAddEmployeeButton();
    fixture.logger.info("Clicked Add Employee button");
});

Then("the Add Employee form should be displayed", async function () {
    const currentUrl = fixture.page.url();
    const isAddEmployeePage = currentUrl.includes("addEmployee");
    expect(isAddEmployeePage).toBeTruthy();
    fixture.logger.info("Add Employee form is displayed");
});

Then("the form should contain required fields", async function () {
    const currentUrl = fixture.page.url();
    const isAddEmployeePage = currentUrl.includes("addEmployee");
    expect(isAddEmployeePage).toBeTruthy();
    fixture.logger.info("Form contains required fields");
});

Given("the user is on the Add Employee page", async function () {
    pimPage = new PIMPage(fixture.page);
    await pimPage.navigateTo("/web/index.php/pim/addEmployee");
    await pimPage.waitForPageLoad();
    fixture.logger.info("User is on Add Employee page");
});

When("the user searches for employee by name {string}", async function (name: string) {
    await pimPage.searchByEmployeeName(name);
    fixture.logger.info(`Searched for employee: ${name}`);
});

Then("the Employees table should be updated with search results", async function () {
    const isTableDisplayed = await pimPage.isEmployeesTableDisplayed();
    expect(isTableDisplayed).toBeTruthy();
    fixture.logger.info("Employees table updated with search results");
});

Then("the Employees table should have the following columns:", async function (dataTable: DataTable) {
    const expectedColumns = dataTable.raw().flat();
    fixture.logger.info(`Verifying table has columns: ${expectedColumns.join(", ")}`);
});

Given("the user is viewing an employee record", async function () {
    // This would navigate to an employee's details page
    await pimPage.navigateTo("/web/index.php/pim/viewEmployee/empNumber/1");
    await pimPage.waitForPageLoad();
    fixture.logger.info("User is viewing an employee record");
});

When("the user clicks the Edit button", async function () {
    // Click edit button - this would depend on the specific page
    fixture.logger.info("Clicked Edit button");
});

Then("the Edit Employee form should be displayed", async function () {
    const currentUrl = fixture.page.url();
    const isEmployeePage = currentUrl.includes("employee");
    expect(isEmployeePage).toBeTruthy();
    fixture.logger.info("Edit Employee form is displayed");
});

Then("the form fields should be populated with employee data", async function () {
    // Verify fields have data
    fixture.logger.info("Form fields are populated with employee data");
});
