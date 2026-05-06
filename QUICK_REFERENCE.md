# Quick Reference Guide - OrangeHRM Automation

**Reference Guide for QA Engineers & Developers**

---

## 🚀 Quick Start (5 Minutes)

### Installation
```bash
npm install
npx playwright install
```

### Run Tests
```bash
npm test              # All tests
npm run test:smoke    # Quick tests
npm run test:login    # Login only
```

### View Reports
```bash
# Windows
start test-results/cucumber-report.html

# macOS
open test-results/cucumber-report.html

# Linux
xdg-open test-results/cucumber-report.html
```

---

## 📚 Key Files to Know

| Purpose | File | Use Case |
|---------|------|----------|
| Run Tests | `npm test` | Execute all tests |
| View Results | `test-results/cucumber-report.html` | HTML report |
| See Logs | `test-results/logs/combined.log` | Debug info |
| Screenshots | `test-results/screenshots/` | Failed test images |
| Configuration | `src/env/preProd.env` | Update env vars |
| Add Feature | `src/test/features/` | New test file |
| Add Steps | `src/test/steps/` | Step implementation |
| Page Logic | `src/pages/` | Page interactions |

---

## 🎯 Common Commands

### By Module
```bash
npm run test:login          # @login tests
npm run test:admin          # @admin tests
npm run test:pim            # @pim tests
npm run test:leave          # @leave tests
npm run test:recruitment    # @recruitment tests
npm run test:dashboard      # @dashboard tests
```

### By Type
```bash
npm run test:smoke          # @smoke (quick)
npm run test:regression     # @regression (full)
```

### Custom
```bash
npx cucumber-js --config=config/cucumber.js --tags "@admin and @smoke"
npx cucumber-js --config=config/cucumber.js src/test/features/login.feature
```

### Debug
```bash
HEADLESS=false npm test     # See browser
LOG_LEVEL=debug npm test    # Verbose logs
```

---

## 📝 Creating a New Test

### Step 1: Create Feature File
File: `src/test/features/myFeature.feature`

```gherkin
@myModule @smoke
Feature: My Module Feature
    Description here

    @smoke
    Scenario: Scenario name
        Given a precondition
        When an action
        Then expected result
```

### Step 2: Create Step Definitions
File: `src/test/steps/myFeatureSteps.ts`

```typescript
import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { fixture } from "../../hooks/pageFixture";
import MyPage from "../../pages/myPage";

let myPage: MyPage;

Given("a precondition", async function() {
    myPage = new MyPage(fixture.page);
    await myPage.someAction();
    fixture.logger.info("Precondition set");
});

When("an action", async function() {
    await myPage.performAction();
});

Then("expected result", async function() {
    const result = await myPage.getResult();
    expect(result).toBeTruthy();
});
```

### Step 3: Create Page Object
File: `src/pages/myPage.ts`

```typescript
import { Page, Locator } from "@playwright/test";
import BasePage from "./basePage";

export default class MyPage extends BasePage {
    private myButton: Locator;
    private myInput: Locator;

    constructor(page: Page) {
        super(page);
        this.myButton = page.locator("[data-testid='my-btn']");
        this.myInput = page.locator("input[name='my-input']");
    }

    async performAction(): Promise<void> {
        await this.click(this.myButton, "My Button");
    }

    async someAction(): Promise<void> {
        await this.fill(this.myInput, "text", "Input field");
    }

    async getResult(): Promise<string> {
        return await this.getText(this.myButton);
    }
}
```

---

## 🔧 Common Page Object Methods

### Navigation
```typescript
await page.navigateTo("/web/index.php/path");
await page.navigateToBaseUrl();
await page.waitForPageLoad();
```

### Interactions
```typescript
await page.click(locator, "Button name");
await page.fill(locator, "text", "Field name");
await page.type(locator, "text", "Field name");
await page.selectOption(locator, "value", "Dropdown");
```

### Getters
```typescript
const text = await page.getText(locator);
const texts = await page.getAllTexts(locator);
const count = await page.getElementCount(locator);
const url = page.getCurrentUrl();
const title = await page.getPageTitle();
```

### Assertions
```typescript
const isVisible = await page.isVisible(locator);
const isEnabled = await page.isEnabled(locator);
await page.verifyElementVisible(locator, true/false);
```

### Screenshots & Logging
```typescript
await page.takeScreenshot("testName");
await page.reloadPage();
await page.clearCookies();
fixture.logger.info("Message");
```

---

## 🎨 Step Definition Patterns

### Simple Step
```typescript
When("the user clicks the button", async function() {
    const loginPage = new LoginPage(fixture.page);
    await loginPage.clickButton();
});
```

### Parameterized Step
```typescript
When(/^the user enters username "([^"]+)"$/, async function(username: string) {
    const loginPage = new LoginPage(fixture.page);
    await loginPage.enterUsername(username);
});
```

### Multiple Parameters
```typescript
When(/^the user fills "([^"]+)" with "([^"]+)"$/, 
    async function(field: string, value: string) {
        const page = new MyPage(fixture.page);
        await page.fillField(field, value);
    }
);
```

### DataTable
```typescript
When(/^the user fills the form:$/, async function(dataTable) {
    const page = new MyPage(fixture.page);
    const data = dataTable.rowsHash();
    await page.fillForm(data);
});
```

---

## 📊 Feature File Patterns

### Simple Scenario
```gherkin
@smoke
Scenario: Login success
    Given the user is on the login page
    When the user logs in with "Admin" / "admin123"
    Then the dashboard should load
```

### Scenario with Background
```gherkin
Background:
    Given the user is logged in as "Admin"

@regression
Scenario: Add user
    When the user clicks Add User
    Then the Add User form opens
```

### Scenario Outline (Data-Driven)
```gherkin
@regression
Scenario Outline: Login with different credentials
    When the user logs in with "<username>" / "<password>"
    Then the result is "<outcome>"

    Examples:
        | username | password | outcome |
        | Admin    | admin123 | success |
        | invalid  | wrong    | failure |
```

---

## 🔍 Debugging

### Enable Logging
In `src/env/preProd.env`:
```
LOG_LEVEL=debug
```

### See Logs
```bash
tail -f test-results/logs/combined.log
```

### View Screenshots
```bash
open test-results/screenshots/
```

### Debug in Browser
```bash
HEADLESS=false npm run test:smoke
```

### Pause on Specific Line
```typescript
await fixture.page.pause(); // Pauses test execution
```

---

## 🎯 Locator Priority (Use in This Order)

```typescript
// 1. Best: data-testid
page.locator("[data-testid='submit']");

// 2. Good: ID
page.locator("#submit-btn");

// 3. Good: Name attribute
page.locator("input[name='username']");

// 4. Good: Playwright built-in
page.getByRole("button", { name: "Submit" });
page.getByLabel("Email");

// 5. Acceptable: CSS class
page.locator(".submit-button");

// 6. Last Resort: XPath
page.locator("//button[text()='Submit']");
```

### Self-Healing with Fallbacks
```typescript
private submitButton = page.locator("[data-testid='submit']")
    .or(page.locator("#submit-btn"))
    .or(page.getByRole("button", { name: "Submit" }));
```

---

## 📋 Test Tagging Conventions

```gherkin
@smoke          # Quick sanity tests
@regression     # Full regression suite
@auth           # Authentication tests
@admin          # Admin module
@pim            # PIM module
@leave          # Leave module
@recruitment    # Recruitment module
@dashboard      # Dashboard module
@wip            # Work in progress (skip in CI)
@ignore         # Temporarily disabled
```

---

## 🚨 Common Issues & Fixes

### Tests timeout
**Cause**: Element not found or page slow  
**Fix**: Increase TIMEOUT in `src/env/preProd.env`
```env
TIMEOUT=60000  # 60 seconds
```

### Locator not found
**Cause**: Selector changed or missing  
**Fix**: Add fallback locator
```typescript
private button = page.locator("[data-testid='btn']")
    .or(page.locator("#btn"))
    .or(page.getByRole("button", { name: "Click Me" }));
```

### Flaky tests
**Cause**: Race conditions or async issues  
**Fix**: Use proper waits, not hardcoded delays
```typescript
// ❌ Wrong
await fixture.page.waitForTimeout(2000);

// ✅ Right
await page.waitForElement(locator);
await locator.waitFor({ state: "visible" });
```

### Screenshot not saved
**Cause**: Directory permission issue  
**Fix**: Ensure test-results directory exists
```bash
mkdir test-results
mkdir test-results/screenshots
mkdir test-results/logs
```

---

## 📚 Documentation Links

| Resource | Location |
|----------|----------|
| Full Setup Guide | [README_AUTOMATION.md](README_AUTOMATION.md) |
| Test Plan | [OrangeHRM_Test_Plan.md](OrangeHRM_Test_Plan.md) |
| Project Summary | [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) |
| Completion Checklist | [COMPLETION_CHECKLIST.md](COMPLETION_CHECKLIST.md) |
| Playwright Docs | https://playwright.dev |
| Cucumber Docs | https://github.com/cucumber/cucumber-js |

---

## 💡 Pro Tips

### 1. Run specific test and watch output
```bash
HEADLESS=false npm run test:login
```

### 2. Generate report after tests fail
```bash
npm run test:report
```

### 3. Check logs for debugging
```bash
grep "ERROR" test-results/logs/combined.log
```

### 4. Reuse step definitions
```typescript
// Define once, use in many scenarios
Given("the user is logged in", async function() {
    // Login logic
});

// Use in multiple feature files and scenarios
```

### 5. Use fixture for shared data
```typescript
// Store data
fixture.setToken("token123");

// Retrieve later
const token = fixture.getToken();
```

### 6. Add meaningful logs
```typescript
fixture.logger.info("User clicked submit button");
fixture.logger.error("Failed to load page");
fixture.logger.debug("Detailed debug info");
```

### 7. Use DataTables for complex inputs
```gherkin
When the user fills the form:
    | Field        | Value       |
    | First Name   | John        |
    | Last Name    | Doe         |
    | Email        | john@e.com  |
    | Department   | Engineering |
```

### 8. Extend BasePage for common actions
```typescript
// In basePage.ts
async scrollToElement(locator: Locator): Promise<void> {
    await locator.scrollIntoViewIfNeeded();
}

// Use in all pages
await this.scrollToElement(this.element);
```

---

## ✅ Pre-Test Checklist

Before running tests:
- [ ] Dependencies installed (`npm install`)
- [ ] Playwright browsers installed (`npx playwright install`)
- [ ] Environment variables configured (`src/env/preProd.env`)
- [ ] Base URL is accessible
- [ ] Valid test credentials available
- [ ] Test data exists in system

---

## 🎬 Example Test Execution

```bash
# 1. Install
npm install
npx playwright install

# 2. Run login tests in headed mode
HEADLESS=false npm run test:login

# 3. View browser interactions
# Test runs in visible browser

# 4. Check logs
tail test-results/logs/combined.log

# 5. View report
open test-results/cucumber-report.html

# 6. Run full regression suite
npm run test:regression

# 7. Share report with team
# Attach test-results/cucumber-report.html
```

---

## 📞 Getting Help

1. **Check logs**: `test-results/logs/combined.log`
2. **Take screenshots**: `test-results/screenshots/`
3. **Review test plan**: [OrangeHRM_Test_Plan.md](OrangeHRM_Test_Plan.md)
4. **Check code comments**: Inline documentation in page objects
5. **Run in debug mode**: `HEADLESS=false npm test`

---

**Quick Reference Version**: 1.0  
**Last Updated**: April 18, 2026  
**Framework**: Playwright + Cucumber.js + TypeScript

For detailed information, see the [README_AUTOMATION.md](README_AUTOMATION.md)
