# Folder Structure Guidelines

## Project Root Structure

```
NewCropRegressionTests/
├── .github/
│   ├── copilot-instructions.md
│   └── skills/                    # Copilot skill guidelines
├── config/
│   └── cucumber.js                # Cucumber configuration
├── src/
│   ├── env/
│   │   └── *.env                  # Environment configuration files
│   ├── helper/
│   │   ├── browsers/              # Browser management
│   │   ├── env/                   # Environment helpers
│   │   ├── report/                # Report utilities
│   │   ├── types/                 # TypeScript type definitions
│   │   ├── util/                  # Utility functions (logger, etc.)
│   │   └── wrapper/               # Playwright wrappers
│   ├── hooks/
│   │   ├── hooks.ts               # Cucumber Before/After hooks
│   │   └── pageFixture.ts         # Page fixture for sharing state
│   ├── pages/
│   │   ├── basePage.ts            # Base page object class
│   │   └── *.ts                   # Page object classes
│   └── test/
│       ├── features/
│       │   └── *.feature          # Gherkin feature files
│       └── steps/
│           └── *Steps.ts          # Step definition files
├── test-results/                  # Generated test output
├── package.json                   # Project dependencies and scripts
└── tsconfig.json                  # TypeScript configuration
```

## File Naming Conventions

| Type | Location | Naming Pattern | Example |
|------|----------|----------------|---------|
| Feature | `src/test/features/` | `camelCase.feature` | `pharmacySearch.feature` |
| Step Def | `src/test/steps/` | `camelCaseSteps.ts` | `pharmacySearchSteps.ts` |
| Page Object | `src/pages/` | `camelCasePage.ts` | `pharmacySearchPage.ts` |
| Hooks | `src/hooks/` | `camelCase.ts` | `hooks.ts` |
| Helper | `src/helper/` | `camelCase.ts` | `browserManager.ts` |

## Rules

1. **One feature per file** - Each `.feature` file should cover a single workflow or module.
2. **Match step definitions to features** - Name step definition files to match their feature file.
3. **Page objects per page/component** - Create separate page objects for distinct UI pages or reusable components.
4. **Keep hooks organized** - Separate hooks by concern (browser, data, screenshots).
5. **Use the fixture pattern** - Use `pageFixture.ts` to share page and logger across steps.

## Creating New Test Files

When adding a new test:

1. Create feature file: `src/test/features/newFeature.feature`
2. Create step definitions: `src/test/steps/newFeatureSteps.ts`
3. Create/update page objects: `src/pages/newFeaturePage.ts`
4. Run locally to verify before committing

## Import Conventions

```typescript
// Step definitions - import from @cucumber/cucumber
import { Given, When, Then, DataTable } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { fixture } from "../../hooks/pageFixture";
import NewFeaturePage from "../../pages/newFeaturePage";

// Page objects - import from @playwright/test
import { Page, Locator } from "@playwright/test";
import BasePage from "./basePage";

// Hooks - import from @cucumber/cucumber
import { BeforeAll, AfterAll, Before, After, Status } from "@cucumber/cucumber";
import { Browser, BrowserContext } from "@playwright/test";
```

## Key Dependencies

```json
// Key packages in package.json
"devDependencies": {
    "@cucumber/cucumber": "^12.x",
    "@playwright/test": "^1.x",
    "ts-node": "^10.x",
    "cross-env": "^7.x",
    "multiple-cucumber-html-reporter": "^3.x"
}
```
