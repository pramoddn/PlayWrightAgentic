# Page Object Guidelines

## File Location
All page objects go in: `src/pages/*.ts`

## Structure Template

```typescript
import { Page, Locator } from "@playwright/test";
import BasePage from "./basePage";

export default class FeatureNamePage extends BasePage {
    // ==================== LOCATORS ====================

    // Buttons
    private submitButton: Locator;
    private cancelButton: Locator;

    // Input fields
    private searchInput: Locator;
    private nameField: Locator;

    // Dropdowns
    private roleDropdown: Locator;

    // Labels/Text elements
    private errorMessage: Locator;
    private successBanner: Locator;

    // Tables/Lists
    private resultsTable: Locator;
    private resultRows: Locator;

    // ==================== CONSTRUCTOR ====================

    constructor(page: Page) {
        super(page);

        // Initialize locators
        this.submitButton = page.locator("[data-testid='submit-btn']");
        this.cancelButton = page.locator("[data-testid='cancel-btn']");
        this.searchInput = page.locator("#search-input");
        this.nameField = page.locator("input[name='name']");
        this.roleDropdown = page.locator("select#role");
        this.errorMessage = page.locator(".error-message");
        this.successBanner = page.locator(".success-banner");
        this.resultsTable = page.locator("table.results");
        this.resultRows = page.locator("table.results tbody tr");
    }

    // ==================== NAVIGATION ====================

    async navigateToPage(): Promise<void> {
        await this.navigateTo("/feature-page");
        await this.waitForPageLoad();
    }

    // ==================== ACTIONS ====================

    async search(searchTerm: string): Promise<void> {
        await this.searchInput.fill(searchTerm);
        await this.submitButton.click();
    }

    async selectRole(role: string): Promise<void> {
        await this.roleDropdown.selectOption(role);
    }

    async fillForm(data: Record<string, string>): Promise<void> {
        if (data.name) {
            await this.nameField.fill(data.name);
        }
        if (data.role) {
            await this.selectRole(data.role);
        }
    }

    // ==================== GETTERS ====================

    async getErrorMessage(): Promise<string> {
        return await this.errorMessage.textContent() ?? "";
    }

    async getResultCount(): Promise<number> {
        return await this.resultRows.count();
    }

    async getResultTexts(): Promise<string[]> {
        return await this.resultRows.allTextContents();
    }

    // ==================== ASSERTIONS/CHECKS ====================

    async isSuccessBannerVisible(): Promise<boolean> {
        return await this.successBanner.isVisible();
    }

    async waitForResults(): Promise<void> {
        await this.resultsTable.waitFor({ state: "visible" });
    }
}
```

## Locator Strategy Priority

Use locators in this order of preference:

| Priority | Strategy | Example | When to Use |
|----------|----------|---------|-------------|
| 1 | data-testid | `[data-testid="submit"]` | Always preferred |
| 2 | ID | `#submit-button` | Unique, stable IDs |
| 3 | Name attribute | `input[name="email"]` | Form fields |
| 4 | Role + accessible name | `page.getByRole('button', { name: 'Submit' })` | Semantic HTML |
| 5 | Label text | `page.getByLabel('Email')` | Form fields with labels |
| 6 | Placeholder | `page.getByPlaceholder('Enter email')` | Input fields |
| 7 | CSS class | `.submit-button` | Stable, semantic classes |
| 8 | XPath | `//button[text()='Submit']` | Last resort |

## Locator Examples

```typescript
// Preferred: data-testid
private submitButton = this.page.locator("[data-testid='submit-btn']");

// Good: Playwright built-in locators
private submitButton = this.page.getByRole('button', { name: 'Submit' });
private emailInput = this.page.getByLabel('Email Address');
private searchBox = this.page.getByPlaceholder('Search...');

// Acceptable: Stable selectors
private loginForm = this.page.locator("#login-form");
private emailField = this.page.locator("input[name='email']");

// Avoid: Fragile selectors
// private button = this.page.locator("div > div > button"); // Too fragile
// private item = this.page.locator(".css-1a2b3c"); // Generated class
```

## Page Object Best Practices

### Do's
- Initialize locators in the constructor
- Keep locators private
- Group locators by type (buttons, inputs, etc.)
- Create meaningful method names
- Return typed values from getter methods
- Use async/await consistently
- Extend `BasePage` for common functionality

### Don'ts
- Don't expose locators publicly
- Don't put assertions in page objects (except for wait conditions)
- Don't use hardcoded waits (`page.waitForTimeout()`)
- Don't duplicate locators across page objects
- Don't put step definition logic in page objects

## Handling Dynamic Elements

```typescript
// Dynamic locator with parameter
async clickRowByName(name: string): Promise<void> {
    await this.page.locator(`tr:has-text('${name}')`).click();
}

// Waiting for dynamic content
async waitForTableToLoad(): Promise<void> {
    await this.resultsTable.waitFor({ state: "visible" });
    await this.page.waitForLoadState("networkidle");
}

// Getting nth element
async getFirstResult(): Promise<string> {
    return await this.resultRows.first().textContent() ?? "";
}

// Getting all matching elements
async getAllResults(): Promise<string[]> {
    return await this.resultRows.allTextContents();
}
```

## Base Page Pattern

```typescript
// src/pages/basePage.ts
import { Page } from "@playwright/test";
import PlaywrightWrapper from "../helper/wrapper/PlaywrightWrappers";

export default class BasePage {
    protected page: Page;
    protected base: PlaywrightWrapper;

    constructor(page: Page) {
        this.page = page;
        this.base = new PlaywrightWrapper(page);
    }

    async navigateTo(url: string): Promise<void> {
        await this.base.goto(url);
    }

    async getPageTitle(): Promise<string> {
        return await this.page.title();
    }

    async getPageUrl(): Promise<string> {
        return this.page.url();
    }

    async waitForPageLoad(): Promise<void> {
        await this.page.waitForLoadState('networkidle');
    }

    async takeScreenshot(path: string): Promise<void> {
        await this.page.screenshot({ path, type: 'png' });
    }
}
```

## Composition Over Inheritance

For shared components, use composition:

```typescript
// src/pages/components/navigationComponent.ts
import { Page, Locator } from "@playwright/test";

export default class NavigationComponent {
    private page: Page;
    private navLinks: Locator;

    constructor(page: Page) {
        this.page = page;
        this.navLinks = page.locator("nav a");
    }

    async navigateToModule(module: string): Promise<void> {
        await this.page.locator(`nav a:has-text('${module}')`).click();
    }

    async isModuleActive(module: string): Promise<boolean> {
        const activeLink = this.page.locator(`nav a.active:has-text('${module}')`);
        return await activeLink.isVisible();
    }
}

// Usage in page object
import NavigationComponent from "./components/navigationComponent";

export default class DashboardPage extends BasePage {
    private navigation: NavigationComponent;

    constructor(page: Page) {
        super(page);
        this.navigation = new NavigationComponent(page);
    }

    async goToReports(): Promise<void> {
        await this.navigation.navigateToModule("Reports");
    }
}
```
    {
        _navigation = new NavigationComponent(page);
    }

    public async Task GoToPharmacyAsync()
    {
        await _navigation.NavigateToModuleAsync("Pharmacy");
    }
}
```
