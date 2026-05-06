import { Given, When, Then, DataTable } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { fixture } from "../../hooks/pageFixture";
import LoginPage from "../../pages/loginPage";
import DashboardPage from "../../pages/dashboardPage";
import { envConfig } from "../../helper/env/env";

let loginPage: LoginPage;
let dashboardPage: DashboardPage;

Given("the user is logged in as {string}", async function (role: string) {
    loginPage = new LoginPage(fixture.page);
    await loginPage.navigateToLoginPage();
    const username = envConfig.getDefaultUsername();
    const password = envConfig.getDefaultPassword();
    await loginPage.login(username, password);
    fixture.logger.info(`User logged in as ${role}`);
});

Given("the user is on the Dashboard page", async function () {
    dashboardPage = new DashboardPage(fixture.page);
    await dashboardPage.waitForDashboardToLoad();
    fixture.logger.info("User is on Dashboard page");
});

When("the user navigates to the Dashboard", async function () {
    dashboardPage = new DashboardPage(fixture.page);
    await dashboardPage.navigateTo("/web/index.php/dashboard/index");
    await dashboardPage.waitForDashboardToLoad();
    fixture.logger.info("User navigated to Dashboard");
});

Then("the Dashboard page should be displayed", async function () {
    const isDashboardDisplayed = await dashboardPage.isDashboardDisplayed();
    expect(isDashboardDisplayed).toBeTruthy();
    fixture.logger.info("Dashboard page is displayed");
});

Then("the Time at Work widget should be visible", async function () {
    const isVisible = await dashboardPage.isTimeAtWorkWidgetVisible();
    expect(isVisible).toBeTruthy();
    fixture.logger.info("Time at Work widget is visible");
});

Then("the My Actions widget should be visible", async function () {
    const isVisible = await dashboardPage.isMyActionsWidgetVisible();
    expect(isVisible).toBeTruthy();
    fixture.logger.info("My Actions widget is visible");
});

Then("the Quick Launch section should be visible", async function () {
    const isVisible = await dashboardPage.isQuickLaunchSectionVisible();
    expect(isVisible).toBeTruthy();
    fixture.logger.info("Quick Launch section is visible");
});

Then("the Buzz Latest Posts should be visible", async function () {
    const isVisible = await dashboardPage.isBuzzFeedVisible();
    expect(isVisible).toBeTruthy();
    fixture.logger.info("Buzz Latest Posts is visible");
});

When("the user clicks on the Admin link", async function () {
    await dashboardPage.navigateToAdmin();
    fixture.logger.info("Clicked Admin link");
});

When("the user clicks on the PIM link", async function () {
    await dashboardPage.navigateToPIM();
    fixture.logger.info("Clicked PIM link");
});

When("the user clicks on the Leave link", async function () {
    await dashboardPage.navigateToLeave();
    fixture.logger.info("Clicked Leave link");
});

When("the user clicks on the Recruitment link", async function () {
    await dashboardPage.navigateToRecruitment();
    fixture.logger.info("Clicked Recruitment link");
});

When("the user clicks on the My Info link", async function () {
    await dashboardPage.navigateToMyInfo();
    fixture.logger.info("Clicked My Info link");
});

Then("the My Info page should be displayed", async function () {
    const currentUrl = fixture.page.url();
    const isMyInfoPage = currentUrl.includes("viewMyDetails");
    expect(isMyInfoPage).toBeTruthy();
    fixture.logger.info("My Info page is displayed");
});

When("the user clicks on the profile dropdown", async function () {
    await dashboardPage.openProfileDropdown();
    fixture.logger.info("Clicked profile dropdown");
});

When("the user clicks the Logout button", async function () {
    await dashboardPage.logout();
    fixture.logger.info("Clicked Logout button");
});

Then("the user should be redirected to the login page", async function () {
    const currentUrl = fixture.page.url();
    const isLoginPage = currentUrl.includes("login");
    expect(isLoginPage).toBeTruthy();
    fixture.logger.info("User redirected to login page");
});

Then("the Quick Launch section should contain buttons", async function () {
    const buttons = await dashboardPage.getQuickLaunchButtons();
    expect(buttons.length).toBeGreaterThan(0);
    fixture.logger.info(`Quick Launch has ${buttons.length} buttons`);
});
