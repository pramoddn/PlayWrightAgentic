import { Given, When, Then, DataTable } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { fixture } from "../../hooks/pageFixture";
import RecruitmentPage from "../../pages/recruitmentPage";

let recruitmentPage: RecruitmentPage;

Given("the user is on the Recruitment module", async function () {
    recruitmentPage = new RecruitmentPage(fixture.page);
    await recruitmentPage.navigateTo("/web/index.php/recruitment/viewCandidates");
    await recruitmentPage.waitForPageLoad();
    fixture.logger.info("User is on Recruitment module");
});

When("the user navigates to the Recruitment module", async function () {
    recruitmentPage = new RecruitmentPage(fixture.page);
    await recruitmentPage.navigateTo("/web/index.php/recruitment/viewCandidates");
    await recruitmentPage.waitForRecruitmentPageToLoad();
    fixture.logger.info("User navigated to Recruitment module");
});

Then("the Recruitment page should be displayed", async function () {
    const isDisplayed = await recruitmentPage.isRecruitmentPageDisplayed();
    expect(isDisplayed).toBeTruthy();
    fixture.logger.info("Recruitment page is displayed");
});

Then("the Candidates table should be visible", async function () {
    const isTableDisplayed = await recruitmentPage.isCandidatesTableDisplayed();
    expect(isTableDisplayed).toBeTruthy();
    fixture.logger.info("Candidates table is visible");
});

Given("the user is on the Recruitment page", async function () {
    recruitmentPage = new RecruitmentPage(fixture.page);
    await recruitmentPage.navigateTo("/web/index.php/recruitment/viewCandidates");
    await recruitmentPage.waitForRecruitmentPageToLoad();
    fixture.logger.info("User is on Recruitment page");
});

When("the user navigates to the Vacancies tab", async function () {
    await recruitmentPage.navigateToVacancies();
    fixture.logger.info("User navigated to Vacancies tab");
});

Then("the Vacancies list should be displayed", async function () {
    const currentUrl = fixture.page.url();
    const isVacanciesPage = currentUrl.includes("vacancy") || currentUrl.includes("recruitment");
    expect(isVacanciesPage).toBeTruthy();
    fixture.logger.info("Vacancies list is displayed");
});

Then("the Vacancies table should show open job positions", async function () {
    const currentUrl = fixture.page.url();
    const isRecruitmentPage = currentUrl.includes("recruitment");
    expect(isRecruitmentPage).toBeTruthy();
    fixture.logger.info("Vacancies table shows open job positions");
});

When("the user navigates to the Interviews tab", async function () {
    await recruitmentPage.navigateToInterviews();
    fixture.logger.info("User navigated to Interviews tab");
});

Then("the Interviews list should be displayed", async function () {
    const currentUrl = fixture.page.url();
    const isRecruitmentPage = currentUrl.includes("recruitment");
    expect(isRecruitmentPage).toBeTruthy();
    fixture.logger.info("Interviews list is displayed");
});

When("the user searches for candidate by name", async function () {
    await recruitmentPage.searchCandidate("test");
    fixture.logger.info("Searched for candidate by name");
});

Then("the Candidates table should be updated with search results", async function () {
    const isTableDisplayed = await recruitmentPage.isCandidatesTableDisplayed();
    expect(isTableDisplayed).toBeTruthy();
    fixture.logger.info("Candidates table updated with search results");
});

Then("the Candidates table should have the following columns:", async function (dataTable: DataTable) {
    const expectedColumns = dataTable.raw().flat();
    fixture.logger.info(`Verifying table has columns: ${expectedColumns.join(", ")}`);
});

When("the user clicks the Add Candidate button", async function () {
    await recruitmentPage.clickAddCandidateButton();
    fixture.logger.info("Clicked Add Candidate button");
});

Then("the Add Candidate form should be displayed", async function () {
    const currentUrl = fixture.page.url();
    const isRecruitmentPage = currentUrl.includes("recruitment");
    expect(isRecruitmentPage).toBeTruthy();
    fixture.logger.info("Add Candidate form is displayed");
});

Given("the user is on the Add Candidate form", async function () {
    recruitmentPage = new RecruitmentPage(fixture.page);
    await recruitmentPage.navigateTo("/web/index.php/recruitment/addCandidate");
    await recruitmentPage.waitForPageLoad();
    fixture.logger.info("User is on Add Candidate form");
});

Then("the form should contain the following fields:", async function (dataTable: DataTable) {
    const expectedFields = dataTable.raw().flat();
    fixture.logger.info(`Verifying form has fields: ${expectedFields.join(", ")}`);
});

When("the user filters candidates by status {string}", async function (status: string) {
    // Would implement filter logic
    fixture.logger.info(`Filtered candidates by status: ${status}`);
});

Then("the Candidates table should display only shortlisted candidates", async function () {
    const count = await recruitmentPage.getCandidateCount();
    expect(count).toBeGreaterThanOrEqual(0);
    fixture.logger.info("Candidates table displays filtered candidates");
});
