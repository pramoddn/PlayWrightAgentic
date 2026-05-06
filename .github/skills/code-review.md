# Test Automation Code Review Guidelines

## Review Checklist

### Feature Files

- [ ] **Clear scenario names** - Describes the test intent
- [ ] **Business language** - No technical implementation details
- [ ] **Appropriate tags** - Has `@smoke`, `@regression`, or module tags
- [ ] **Independent scenarios** - No dependencies between scenarios
- [ ] **Data-driven where appropriate** - Uses Scenario Outline for variations
- [ ] **Background used correctly** - Common setup, not test data
- [ ] **No hardcoded data** - Uses parameters or examples table
- [ ] **2-space indentation** - Cucumber.js convention

### Step Definitions

- [ ] **Thin steps** - Delegates to page objects
- [ ] **No locators** - Uses page object methods
- [ ] **Proper async/await** - No missing awaits
- [ ] **Uses fixture pattern** - Uses `fixture.page` for page access
- [ ] **Reusable** - Generic enough for multiple scenarios
- [ ] **No duplication** - Reuses existing steps
- [ ] **Playwright expect** - Uses `expect` from `@playwright/test`
- [ ] **No hardcoded waits** - Uses proper wait strategies

### Page Objects

- [ ] **Private locators** - Not exposed publicly
- [ ] **Organized structure** - Locators, constructor, methods grouped
- [ ] **Stable locators** - Prefers data-testid, role, label
- [ ] **No assertions** - Returns data for step to assert
- [ ] **Async methods** - Proper async/await usage
- [ ] **Extends BasePage** - Uses base class for common functionality
- [ ] **Meaningful method names** - Describes the action

## Common Issues to Flag

### Feature Files

```gherkin
# BAD: Technical implementation details
When I click the button with id "submit-btn"
And I wait for 5 seconds

# GOOD: Business language
When I submit the prescription
And the prescription is processed
```

```gherkin
# BAD: Dependent scenarios
Scenario: Create patient
    ...creates patient...

Scenario: Edit patient
    ...assumes patient from above exists...

# GOOD: Independent scenarios
Scenario: Edit existing patient
    Given a patient "Test Patient" exists
    When I edit the patient's name to "Updated Name"
    Then the patient name should be "Updated Name"
```

### Step Definitions

```typescript
// BAD: Locator in step definition
When(/^I click submit$/, async function () {
    await fixture.page.click("#submit-button");
});

// GOOD: Delegate to page object
When(/^I click submit$/, async function () {
    const formPage = new FormPage(fixture.page);
    await formPage.submit();
});
```

```typescript
// BAD: Missing await
When(/^I click submit$/, async function () {
    const formPage = new FormPage(fixture.page);
    formPage.submit(); // Missing await!
});

// GOOD: Proper async
When(/^I click submit$/, async function () {
    const formPage = new FormPage(fixture.page);
    await formPage.submit();
});
```

```typescript
// BAD: Using non-Playwright assertions
import assert from "assert";
assert.strictEqual(result, true);

// GOOD: Playwright expect
import { expect } from "@playwright/test";
expect(result).toBe(true);
```

### Page Objects

```typescript
// BAD: Fragile locator
private submitButton = this.page.locator("div.form-actions > button:nth-child(2)");

// GOOD: Stable locator
private submitButton = this.page.locator("[data-testid='submit-btn']");
```

```typescript
// BAD: Assertion in page object
async verifySuccess(): Promise<void> {
    const isVisible = await this.successMessage.isVisible();
    expect(isVisible).toBe(true); // Don't assert in page objects
}

// GOOD: Return data for step to assert
async isSuccessVisible(): Promise<boolean> {
    return await this.successMessage.isVisible();
}
```

```typescript
// BAD: Hardcoded wait
async waitForResult(): Promise<void> {
    await this.page.waitForTimeout(5000); // Never use hardcoded waits
}

// GOOD: Proper wait strategy
async waitForResult(): Promise<void> {
    await this.resultsTable.waitFor({ state: "visible" });
}
```

## Review Process

1. **Check file location** - Is it in the correct folder?
2. **Verify naming** - Follows conventions (camelCase for files)?
3. **Review structure** - Follows templates?
4. **Check for reuse** - Could use existing code?
5. **Test independence** - Can run in isolation?
6. **Locator stability** - Will it break easily?
7. **Error handling** - Graceful failures?
8. **Documentation** - Complex logic explained with comments?

## Review Comments Template

```markdown
### Must Fix
- [ ] Issue description and location

### Should Fix
- [ ] Issue description and location

### Consider
- [ ] Suggestion for improvement

### Good
- Positive feedback on well-done aspects
```

## TypeScript Specific Checks

- [ ] Uses `const` and `let` appropriately (no `var`)
- [ ] Proper type annotations where needed
- [ ] No `any` types unless necessary
- [ ] Proper null/undefined handling
- [ ] Uses async/await consistently (no `.then()` chains)
- [ ] Follows naming conventions (camelCase for variables/functions)
- [ ] Uses JSDoc comments for public methods
- [ ] No TypeScript compiler warnings
