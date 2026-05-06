# Copilot Instructions for NewCropRegressionTests

## Quick Reference Index
This file is an index. Detailed guidelines live in the `skills/` folder -- read the specific file relevant to your current task.

## Skills Files
| File | When to Read |
|------|--------------|
| [skills/folder-structure.md](skills/folder-structure.md) | Creating new files, organizing code, understanding project layout |
| [skills/feature-file-guidelines.md](skills/feature-file-guidelines.md) | Writing Gherkin feature files, tagging conventions |
| [skills/step-definition-guidelines.md](skills/step-definition-guidelines.md) | Creating step definitions, using fixture pattern |
| [skills/page-object-guidelines.md](skills/page-object-guidelines.md) | Page objects, locators, extending BasePage |
| [skills/report-generation.md](skills/report-generation.md) | Test reporting with Cucumber HTML Reporter |
| [skills/self-healing.md](skills/self-healing.md) | Resilient locator strategies, fallback patterns |
| [skills/code-review.md](skills/code-review.md) | Reviewing test automation code, checklist |

## Project Overview
- **Project Name**: ncp-playwright-automation
- **Framework**: Playwright + Cucumber.js + TypeScript + Page Object Model (POM)
- **Purpose**: End-to-end test automation for the "NewCrop" healthcare application
- **BDD Framework**: Cucumber.js with Gherkin feature files
- **Browser Automation**: Playwright
- **Language**: TypeScript
- **Assertions**: Playwright's `expect`
- **Reporting**: multiple-cucumber-html-reporter

## Technology Stack
| Component | Technology | Version |
|-----------|------------|---------|
| BDD Framework | @cucumber/cucumber | ^12.6.0 |
| Browser Automation | @playwright/test | ^1.59.0 |
| Language | TypeScript | via ts-node |
| Assertions | Playwright's expect | Built-in |
| Reporting | multiple-cucumber-html-reporter | ^3.9.3 |
| Logging | winston | ^3.13.1 |
| Environment | dotenv | ^16.6.1 |

## Key Directories & Files
```
NewCropRegressionTests/
├── config/
│   └── cucumber.js              # Cucumber configuration
├── src/
│   ├── env/
│   │   └── preProd.env          # Environment variables
│   ├── helper/
│   │   ├── browsers/browserManager.ts  # Browser launch config
│   │   ├── env/env.ts           # Environment loading
│   │   ├── util/logger.ts       # Winston logger config
│   │   └── wrapper/PlaywrightWrappers.ts  # Playwright helpers
│   ├── hooks/
│   │   ├── hooks.ts             # Cucumber Before/After hooks
│   │   └── pageFixture.ts       # Shared fixture (page, logger, token)
│   ├── pages/
│   │   ├── basePage.ts          # Base class for all page objects
│   │   └── *.ts                 # Page object classes
│   └── test/
│       ├── features/            # Gherkin .feature files
│       └── steps/               # Step definition files (*Steps.ts)
├── test-results/                # Generated reports, screenshots, logs
├── package.json                 # Dependencies and npm scripts
└── tsconfig.json                # TypeScript configuration
```

## Developer Workflows

### Install dependencies
```powershell
npm install
npx playwright install
```

### Run all tests
```powershell
npm test
```

### Run tests by tag
```powershell
npm run test:login      # @login tag
npm run test:profile    # @profile tag
npm run test:account    # @accountOne tag
```

### Run specific tag manually
```powershell
cross-env ENV=preProd cucumber-js --config=config/cucumber.js --tags @smoke
```

### Rerun failed tests
```powershell
npm run test:rerun
```

### Generate HTML report
HTML reports are auto-generated after test runs via `posttest` script.
- Report location: `test-results/{jobName}/html-report/index.html`

## Core Patterns

### Fixture Pattern
The `fixture` object in `src/hooks/pageFixture.ts` shares state across steps:
```typescript
import { fixture } from "../../hooks/pageFixture";

// Access the page
const page = fixture.page;

// Access the logger
fixture.logger.info("Step executed");

// Token management
fixture.setToken(token);
const token = fixture.getToken();
```

### Page Object Pattern
All page objects extend `BasePage`:
```typescript
import { Page, Locator } from "@playwright/test";
import BasePage from "./basePage";

export default class MyPage extends BasePage {
    private myButton: Locator;

    constructor(page: Page) {
        super(page);
        this.myButton = page.locator("[data-testid='my-btn']");
    }

    async clickMyButton(): Promise<void> {
        await this.myButton.click();
    }
}
```

### Step Definition Pattern
```typescript
import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { fixture } from "../../hooks/pageFixture";
import MyPage from "../../pages/myPage";

let myPage: MyPage;

When(/^User clicks my button$/, async function () {
    myPage = new MyPage(fixture.page);
    await myPage.clickMyButton();
});
```

## Quick Rules
1. **Feature files**: Use Gherkin syntax, 2-space indentation, business language
2. **Step definitions**: Keep thin, delegate to page objects, use fixture pattern
3. **Page objects**: Extend `BasePage`, private locators, initialize in constructor
4. **Locators**: Prefer `data-testid` > ID > name > role > CSS > XPath
5. **Waits**: No hardcoded waits - use Playwright's built-in waiting
6. **Assertions**: Use Playwright's `expect` from `@playwright/test`
7. **Async**: All async functions use `async/await`
8. **Naming**: camelCase for files, descriptive method names
