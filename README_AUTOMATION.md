# OrangeHRM Playwright Automation Test Suite

Comprehensive end-to-end test automation for OrangeHRM using Playwright, Cucumber.js, and TypeScript with BDD (Behavior-Driven Development) approach.

## 📋 Project Overview

- **Framework**: Playwright + Cucumber.js + TypeScript
- **Testing Approach**: BDD (Behavior-Driven Development)
- **Test Coverage**: 6 major modules with 40+ test scenarios
- **Browser Support**: Chrome, Firefox, WebKit
- **Reporting**: HTML reports with multiple-cucumber-html-reporter

## 📁 Project Structure

```
orangehrm-automation/
├── config/
│   └── cucumber.js              # Cucumber configuration
├── scripts/
│   └── generateReport.js        # HTML report generator
├── src/
│   ├── env/
│   │   └── preProd.env          # Environment variables
│   ├── helper/
│   │   ├── browsers/
│   │   │   └── browserManager.ts  # Browser launch config
│   │   ├── env/
│   │   │   └── env.ts           # Environment loading
│   │   ├── util/
│   │   │   └── logger.ts        # Winston logger setup
│   │   └── wrapper/             # Playwright wrappers
│   ├── hooks/
│   │   ├── hooks.ts             # Cucumber hooks (Before/After)
│   │   └── pageFixture.ts       # Shared fixture
│   ├── pages/
│   │   ├── basePage.ts          # Base page object class
│   │   ├── loginPage.ts         # Login page object
│   │   ├── dashboardPage.ts     # Dashboard page object
│   │   ├── adminPage.ts         # Admin module page object
│   │   ├── pimPage.ts           # PIM module page object
│   │   ├── leavePage.ts         # Leave module page object
│   │   └── recruitmentPage.ts   # Recruitment module page object
│   └── test/
│       ├── features/            # Gherkin feature files
│       │   ├── login.feature
│       │   ├── dashboard.feature
│       │   ├── admin.feature
│       │   ├── pim.feature
│       │   ├── leave.feature
│       │   └── recruitment.feature
│       └── steps/               # Step definitions
│           ├── loginSteps.ts
│           ├── dashboardSteps.ts
│           ├── adminSteps.ts
│           ├── pimSteps.ts
│           ├── leaveSteps.ts
│           └── recruitmentSteps.ts
├── test-results/                # Generated reports and logs
├── package.json                 # Dependencies and scripts
├── tsconfig.json                # TypeScript configuration
└── README.md                    # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Playwright browsers installed

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd orangehrm-automation
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Playwright browsers**
   ```bash
   npx playwright install
   ```

### Configuration

1. **Update environment variables** in `src/env/preProd.env`:
   ```env
   BASE_URL=https://opensource-demo.orangehrmlive.com/
   DEFAULT_USERNAME=Admin
   DEFAULT_PASSWORD=admin123
   HEADLESS=true
   SLOW_MO=0
   TIMEOUT=30000
   BROWSER=chromium
   LOG_LEVEL=info
   ```

2. **Set Node environment variable** (optional):
   ```bash
   # Windows
   set ENV=preProd
   
   # macOS/Linux
   export ENV=preProd
   ```

## ✨ Running Tests

### Run All Tests
```bash
npm test
```

### Run Tests by Module
```bash
# Login tests
npm run test:login

# Admin module tests
npm run test:admin

# PIM (Employee Management) tests
npm run test:pim

# Leave management tests
npm run test:leave

# Recruitment tests
npm run test:recruitment

# Dashboard tests
npm run test:dashboard
```

### Run by Tag
```bash
# Smoke tests
npm run test:smoke

# Regression tests
npm run test:regression

# Custom tags
npx cucumber-js --config=config/cucumber.js --tags "@tag1 or @tag2"
```

### Run Specific Feature File
```bash
npx cucumber-js --config=config/cucumber.js src/test/features/login.feature
```

### Run in Non-Headless Mode (with browser UI)
```bash
HEADLESS=false npm test
```

## 📊 Test Reports

### View HTML Report
After running tests, open the HTML report:
```bash
# Windows
start test-results/cucumber-report.html

# macOS
open test-results/cucumber-report.html

# Linux
xdg-open test-results/cucumber-report.html
```

### Test Report Location
- **HTML Report**: `test-results/cucumber-report.html`
- **JSON Report**: `test-results/cucumber-report.json`
- **Screenshots**: `test-results/screenshots/`
- **Logs**: `test-results/logs/`

## 🏗️ Architecture & Patterns

### Page Object Model (POM)
All page interactions are encapsulated in page object classes extending `BasePage`:

```typescript
import BasePage from "./basePage";

export default class MyPage extends BasePage {
    // Locators
    private submitButton: Locator;
    
    // Constructor
    constructor(page: Page) {
        super(page);
        this.submitButton = page.locator("[data-testid='submit']");
    }
    
    // Methods
    async clickSubmit(): Promise<void> {
        await this.click(this.submitButton, "Submit button");
    }
}
```

### Fixture Pattern
Shared state across steps using the fixture:

```typescript
import { fixture } from "../../hooks/pageFixture";

fixture.page        // Current Playwright page
fixture.logger      // Winston logger instance
fixture.token       // User token (if needed)
fixture.getToken()  // Get stored token
fixture.setToken()  // Store token
```

### BDD Feature Files
Business-readable test scenarios in Gherkin:

```gherkin
@smoke @login
Scenario: Successful admin login
    Given the user is on the OrangeHRM login page
    When the user enters username "Admin"
    And the user enters password "admin123"
    And the user clicks the Login button
    Then the user should be redirected to the Dashboard page
```

### Self-Healing Locators
Multiple fallback strategies for resilient locator matching:

```typescript
// Locator with fallbacks
private submitButton = page.locator("[data-testid='submit']")
    .or(page.locator("#submit-button"))
    .or(page.getByRole("button", { name: "Submit" }))
    .or(page.locator("button[type='submit']"));
```

## 🧪 Test Coverage

### Authentication & Login (6 scenarios)
- ✅ Successful admin login
- ✅ Invalid username
- ✅ Invalid password
- ✅ Empty field validation
- ✅ Forgot password link

### Dashboard (7 scenarios)
- ✅ Dashboard widget visibility
- ✅ Navigation between modules
- ✅ User logout
- ✅ Quick launch buttons

### Admin Module (7 scenarios)
- ✅ System users list
- ✅ User search
- ✅ Add new user
- ✅ Job management
- ✅ Organization management

### PIM - Personnel Management (7 scenarios)
- ✅ Employee list
- ✅ Employee search
- ✅ Add employee
- ✅ View employee details
- ✅ Edit employee information

### Leave Management (7 scenarios)
- ✅ Leave requests list
- ✅ Apply for leave
- ✅ View leave entitlements
- ✅ Assign leave (admin)
- ✅ Leave approval workflow

### Recruitment (8 scenarios)
- ✅ Candidates list
- ✅ Job vacancies
- ✅ Search candidates
- ✅ Add candidate
- ✅ Interview management

## 📝 Creating New Tests

### 1. Create Feature File
Create `src/test/features/myFeature.feature`:

```gherkin
@tag
Feature: Feature Name
    Description

    @smoke
    Scenario: Scenario name
        Given a precondition
        When an action
        Then an outcome
```

### 2. Create Step Definitions
Create `src/test/steps/myFeatureSteps.ts`:

```typescript
import { Given, When, Then } from "@cucumber/cucumber";
import { fixture } from "../../hooks/pageFixture";
import MyPage from "../../pages/myPage";

let myPage: MyPage;

Given("a precondition", async function() {
    myPage = new MyPage(fixture.page);
    await myPage.navigateTo("/path");
});
```

### 3. Create Page Object
Create `src/pages/myPage.ts`:

```typescript
import BasePage from "./basePage";
import { Page, Locator } from "@playwright/test";

export default class MyPage extends BasePage {
    private myButton: Locator;
    
    constructor(page: Page) {
        super(page);
        this.myButton = page.locator("[data-testid='my-btn']");
    }
    
    async clickMyButton(): Promise<void> {
        await this.click(this.myButton, "My button");
    }
}
```

## 🔍 Debugging

### Run Tests in Debug Mode
```bash
# Pause on failures
DEBUG=pw:api npm test

# Step through with inspector
npx playwright test --debug
```

### View Browser While Running
```bash
HEADLESS=false npm test
```

### Enable Verbose Logging
```bash
LOG_LEVEL=debug npm test
```

### Check Screenshots
After a failed test:
```bash
# View screenshots in test-results/screenshots/
```

## 📚 Best Practices

### Page Objects
- ✅ Keep locators private
- ✅ Initialize in constructor
- ✅ Use meaningful method names
- ✅ Return typed values from getters
- ✅ Group locators by type

### Step Definitions
- ✅ Keep steps thin and focused
- ✅ Delegate to page objects
- ✅ Use fixture for shared state
- ✅ Log important actions
- ✅ Use async/await consistently

### Feature Files
- ✅ Write from user perspective
- ✅ Use business language
- ✅ Keep scenarios independent
- ✅ Use Scenario Outline for data-driven tests
- ✅ Tag appropriately

### Locators (Priority Order)
1. `data-testid` attributes (preferred)
2. `id` attributes
3. `name` attributes
4. Playwright built-in locators (role-based)
5. CSS classes (stable ones)
6. XPath (last resort)

## 🛠️ Troubleshooting

### Tests timeout
- Increase `TIMEOUT` in `.env`
- Check network connectivity
- Verify element visibility with browser dev tools

### Locator issues
- Use browser inspector to verify selectors
- Add fallback locators using `.or()`
- Check for dynamic IDs or classes

### Screenshot/log not saving
- Ensure `test-results` directory has write permissions
- Create directory manually: `mkdir test-results`

### Playwright browsers not found
```bash
npx playwright install
```

## 📞 Support & Contribution

For issues or contributions:
1. Check existing test cases for patterns
2. Follow the coding standards in this project
3. Add tests for new features
4. Update this README for new test coverage

## 📄 License

MIT License - Feel free to use and modify as needed.

---

**Last Updated**: April 18, 2026  
**Framework Version**: Playwright ^1.59.0 + Cucumber.js ^12.6.0
