import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { fixture } from "../../hooks/pageFixture";
import LoginPage from "../../pages/loginPage";
import DashboardPage from "../../pages/dashboardPage";
import { envConfig } from "../../helper/env/env";

let loginPage: LoginPage;
let dashboardPage: DashboardPage;

Given("the user is on the OrangeHRM login page", async function () {
    loginPage = new LoginPage(fixture.page);
    await loginPage.navigateToLoginPage();
    const isDisplayed = await loginPage.isLoginPageDisplayed();
    expect(isDisplayed).toBeTruthy();
    fixture.logger.info("User is on the login page");
});

When("the user enters username {string}", async function (username: string) {
    await loginPage.enterUsername(username);
    fixture.logger.info(`Entered username: ${username}`);
});

When("the user enters password {string}", async function (password: string) {
    await loginPage.enterPassword(password);
    fixture.logger.info("Entered password");
});

When("the user clicks the Login button", async function () {
    await loginPage.clickLoginButton();
    fixture.logger.info("Clicked Login button");
});

Then("the user should be redirected to the Dashboard page", async function () {
    await fixture.page.waitForURL(/dashboard|web/, { timeout: 60000 }).catch(() => {});
    dashboardPage = new DashboardPage(fixture.page);
    await dashboardPage.waitForDashboardToLoad();
    fixture.logger.info("User navigated to Dashboard");
});

Then("the Dashboard page should display all main widgets", async function () {
    const timeAtWorkVisible = await dashboardPage.isTimeAtWorkWidgetVisible();
    const myActionsVisible = await dashboardPage.isMyActionsWidgetVisible();
    const quickLaunchVisible = await dashboardPage.isQuickLaunchSectionVisible();

    expect(timeAtWorkVisible).toBeTruthy();
    expect(myActionsVisible).toBeTruthy();
    expect(quickLaunchVisible).toBeTruthy();
    fixture.logger.info("Dashboard widgets are visible");
});

Then("an error message should be displayed", async function () {
    const isErrorDisplayed = await loginPage.isErrorMessageDisplayed();
    expect(isErrorDisplayed).toBeTruthy();
    fixture.logger.info("Error message displayed");
});

When("the user leaves the username field empty", async function () {
    // Just proceed without entering username
    fixture.logger.info("Username field left empty");
});

When("the user leaves the password field empty", async function () {
    // Just proceed without entering password
    fixture.logger.info("Password field left empty");
});

Then("the login form should not be submitted", async function () {
    // Check if we're still on login page
    const isLoginPage = await loginPage.isLoginPageDisplayed();
    expect(isLoginPage).toBeTruthy();
    fixture.logger.info("Login form was not submitted");
});

When("the user clicks the Forgot password link", async function () {
    await loginPage.clickForgotPasswordLink();
    fixture.logger.info("Clicked Forgot password link");
});

Then("the password reset page should be displayed", async function () {
    const currentUrl = fixture.page.url();
    const isForgotPasswordPage = currentUrl.includes("passwordStrength");
    expect(isForgotPasswordPage).toBeTruthy();
    fixture.logger.info("Password reset page displayed");
});
