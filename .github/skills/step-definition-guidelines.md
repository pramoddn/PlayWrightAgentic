# Step Definition Guidelines

## File Location
All step definitions go in: `src/test/steps/*Steps.ts`

## Structure Template

```typescript
import { Given, When, Then, DataTable } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { fixture } from "../../hooks/pageFixture";
import FeatureNamePage from "../../pages/featureNamePage";

let featurePage: FeatureNamePage;

Given(/^a precondition statement$/, async function () {
    featurePage = new FeatureNamePage(fixture.page);
    await featurePage.navigateToPage();
});

When(/^an action is performed$/, async function () {
    featurePage = new FeatureNamePage(fixture.page);
    await featurePage.performAction();
});

Then(/^expected outcome occurs$/, async function () {
    featurePage = new FeatureNamePage(fixture.page);
    const result = await featurePage.getResult();
    expect(result).toBe(true);
});
```

## Step Definition Patterns

### Parameterized Steps

```typescript
// String parameter with quotes
Given(/^the user is logged in as a "([^"]+)"$/, async function (role: string) {
    const loginPage = new LoginPage(fixture.page);
    await loginPage.loginAsRole(role);
});

// Integer parameter
When(/^the user enters quantity (\d+)$/, async function (quantity: number) {
    const prescriptionPage = new PrescriptionPage(fixture.page);
    await prescriptionPage.enterQuantity(quantity);
});

// Multiple parameters
Given(/^Enter the username password and click on the login button as ([^,]+), ([^,]+)$/, async function (username: string, password: string) {
    const loginPage = new LoginPage(fixture.page);
    await loginPage.loginWithCredentials(username, password);
});
```

### Data Table Steps

```typescript
When(/^the user fills in the form:$/, async function (dataTable: DataTable) {
    const formPage = new FormPage(fixture.page);
    const rows = dataTable.hashes();
    for (const row of rows) {
        await formPage.fillField(row.Field, row.Value);
    }
});

// Alternative: Convert to object
When(/^the user creates a prescription with:$/, async function (dataTable: DataTable) {
    const prescriptionPage = new PrescriptionPage(fixture.page);
    const data = dataTable.rowsHash();
    await prescriptionPage.createPrescription(data);
});

// Raw table access
Then(/^Verify validation errors are displayed$/, async function (dataTable: DataTable) {
    const loginPage = new LoginPage(fixture.page);
    const expectedErrors = dataTable.raw().flat();
    await loginPage.verifyValidationErrors(expectedErrors);
});
```

### DocString Steps

```typescript
When(/^the user enters the following XML:$/, async function (docString: string) {
    const xmlPage = new XmlPage(fixture.page);
    await xmlPage.enterXml(docString);
});
```

## Best Practices

### Do's
- Use the `fixture` object to access the page instance
- Keep step definitions thin - delegate to page objects
- Use Playwright's `expect` for assertions
- Handle async/await properly
- Initialize page objects at the start of each step
- Reuse existing steps when possible

### Don'ts
- Don't put locators in step definitions
- Don't use `page.waitForTimeout()` or hardcoded waits
- Don't duplicate step definitions
- Don't put complex logic in step definitions
- Don't access browser directly - use page objects

## Using the Fixture Pattern

The `fixture` object provides access to the page and logger across all steps:

```typescript
// src/hooks/pageFixture.ts
import { Page } from "@playwright/test";
import { Logger } from "winston";

export const fixture = {
    page: undefined as unknown as Page,
    logger: undefined as unknown as Logger
};
```

```typescript
// In step definitions - access via fixture
Given(/^User navigates to the application$/, async function () {
    const loginPage = new LoginPage(fixture.page);
    await loginPage.navigateTo();
    fixture.logger.info("Navigated to application");
});
```

## Sharing State Between Steps

```typescript
// Use module-level variables for the same feature
let savedPrescriptionId: string;

When(/^the user saves the prescription$/, async function () {
    const prescriptionPage = new PrescriptionPage(fixture.page);
    savedPrescriptionId = await prescriptionPage.savePrescription();
});

Then(/^the prescription should be retrievable$/, async function () {
    const prescriptionPage = new PrescriptionPage(fixture.page);
    const prescription = await prescriptionPage.getPrescription(savedPrescriptionId);
    expect(prescription).not.toBeNull();
});

// Or use the World object (this) in Cucumber
When(/^the user saves the prescription$/, async function () {
    const prescriptionPage = new PrescriptionPage(fixture.page);
    this.prescriptionId = await prescriptionPage.savePrescription();
});

Then(/^the prescription should be retrievable$/, async function () {
    const prescriptionPage = new PrescriptionPage(fixture.page);
    const prescription = await prescriptionPage.getPrescription(this.prescriptionId);
    expect(prescription).not.toBeNull();
});
```

## Playwright Assertions Examples

```typescript
// String assertions
expect(result).toBe("Expected");
expect(result).toContain("partial");
expect(result).toMatch(/pattern/);

// Boolean assertions
expect(isVisible).toBe(true);
expect(isEnabled).toBe(false);
expect(isVisible).toBeTruthy();

// Collection assertions
expect(items).toHaveLength(5);
expect(items).toContain("item");
expect(items).toEqual([]);

// Numeric assertions
expect(count).toBeGreaterThan(0);
expect(total).toBeCloseTo(99.99, 2);

// Locator assertions (in page objects)
await expect(page.locator(".success")).toBeVisible();
await expect(page.locator("input")).toHaveValue("expected");
await expect(page.locator(".error")).toContainText("error message");
```
