# Self-Healing Locator Guidelines

## Overview

Self-healing locators adapt when UI elements change, reducing test maintenance. This guide covers strategies for building resilient locators in TypeScript with Playwright.

## Locator Resilience Strategies

### 1. Multiple Attribute Fallback Using `.or()`

```typescript
// src/helper/util/locatorHelper.ts
import { Page, Locator } from "@playwright/test";

/**
 * Creates a resilient locator with fallback strategies
 */
export function createResilientLocator(page: Page, ...strategies: string[]): Locator {
    if (strategies.length === 0) {
        throw new Error("At least one strategy required");
    }

    let locator = page.locator(strategies[0]);
    for (let i = 1; i < strategies.length; i++) {
        locator = locator.or(page.locator(strategies[i]));
    }
    return locator;
}

// Usage
const submitButton = createResilientLocator(
    this.page,
    "[data-testid='submit']",
    "#submit-button",
    "button:has-text('Submit')",
    "button[type='submit']"
);
```

### 2. Text-Based Fallback

```typescript
async findElementByTextFallback(...texts: string[]): Promise<Locator> {
    for (const text of texts) {
        const locator = this.page.getByText(text, { exact: false });
        if (await locator.count() > 0) {
            return locator;
        }
    }
    throw new Error(`Element not found with texts: ${texts.join(", ")}`);
}
```

### 3. Relative Locators

```typescript
// Find element relative to a stable parent
async findInSection(sectionName: string, role: string): Promise<Locator> {
    const section = this.page.locator(`section:has-text('${sectionName}')`);
    return section.getByRole(role as any);
}

// Usage
const saveButton = await this.findInSection("Patient Details", "button");
```

## Page Object with Self-Healing

```typescript
// src/pages/resilientPage.ts
import { Page, Locator } from "@playwright/test";
import BasePage from "./basePage";

export default class ResilientPage extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    /**
     * Get submit button with fallback locators
     */
    get submitButton(): Locator {
        return this.page.locator("[data-testid='submit']")
            .or(this.page.locator("#submitBtn"))
            .or(this.page.getByRole("button", { name: "Submit" }))
            .or(this.page.locator("button[type='submit']"));
    }

    /**
     * Get input by label with fallbacks
     */
    getInputByLabel(label: string): Locator {
        return this.page.getByLabel(label)
            .or(this.page.locator(`input[placeholder*='${label}' i]`))
            .or(this.page.locator(`input[aria-label*='${label}' i]`));
    }

    /**
     * Smart click with retry
     */
    async smartClick(locator: Locator, maxRetries: number = 3): Promise<void> {
        for (let i = 0; i < maxRetries; i++) {
            try {
                await locator.click({ timeout: 5000 });
                return;
            } catch (error) {
                if (i === maxRetries - 1) throw error;
                await this.page.waitForTimeout(1000);
            }
        }
    }
}
```

## Dynamic Element Handling

```typescript
// Wait for element with dynamic content
async waitForDynamicElement(
    baseSelector: string,
    textContent: string,
    timeoutMs: number = 10000
): Promise<Locator> {
    const locator = this.page.locator(`${baseSelector}:has-text('${textContent}')`);
    await locator.waitFor({ state: "visible", timeout: timeoutMs });
    return locator;
}

// Handle elements that may or may not exist
async clickIfExists(locator: Locator): Promise<boolean> {
    try {
        await locator.waitFor({ state: "visible", timeout: 2000 });
        await locator.click();
        return true;
    } catch {
        return false;
    }
}

// Wait for any of multiple elements
async waitForAnyElement(...locators: Locator[]): Promise<Locator> {
    const promises = locators.map(async (locator, index) => {
        await locator.waitFor({ state: "visible" });
        return { locator, index };
    });

    const result = await Promise.race(promises);
    return result.locator;
}
```

## Helper Wrapper with Resilient Methods

```typescript
// src/helper/wrapper/PlaywrightWrappers.ts
import { Page, Locator, expect } from "@playwright/test";

export default class PlaywrightWrapper {
    private page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    /**
     * Click with auto-wait and retry
     */
    async clickWithRetry(selector: string, retries: number = 3): Promise<void> {
        const locator = this.page.locator(selector);
        for (let i = 0; i < retries; i++) {
            try {
                await locator.click({ timeout: 5000 });
                return;
            } catch (error) {
                if (i === retries - 1) throw error;
                await this.page.waitForLoadState("networkidle");
            }
        }
    }

    /**
     * Fill input with clearing first
     */
    async fillWithClear(selector: string, value: string): Promise<void> {
        const locator = this.page.locator(selector);
        await locator.clear();
        await locator.fill(value);
    }

    /**
     * Wait for element to be stable (not moving/changing)
     */
    async waitForStable(selector: string): Promise<void> {
        const locator = this.page.locator(selector);
        await expect(locator).toBeVisible();
        await expect(locator).toBeEnabled();
    }
}
```

## Locator Priority Patterns

```typescript
// Recommended pattern for resilient locators
const locator = this.page.locator("[data-testid='primary']")
    .or(this.page.getByRole("button", { name: "Primary" }))
    .or(this.page.locator("#primary-btn"))
    .or(this.page.locator(".primary-button"));

// For form inputs
const emailInput = this.page.getByLabel("Email")
    .or(this.page.locator("input[name='email']"))
    .or(this.page.locator("input[type='email']"))
    .or(this.page.getByPlaceholder("Enter email"));

// Handle elements that may or may not exist
async safeGetText(locator: Locator): Promise<string | null> {
    try {
        if (await locator.isVisible({ timeout: 2000 })) {
            return await locator.textContent();
        }
    } catch {
        // Element doesn't exist
    }
    return null;
}
```

## Locator Health Monitoring

```typescript
// src/helper/util/locatorMonitor.ts

class LocatorMonitor {
    private static failedLocators: Map<string, number> = new Map();

    static recordFailure(locatorDescription: string): void {
        const currentCount = this.failedLocators.get(locatorDescription) || 0;
        this.failedLocators.set(locatorDescription, currentCount + 1);
    }

    static getFailureReport(): string {
        let report = "=== Locator Health Report ===\n";
        this.failedLocators.forEach((count, locator) => {
            report += `${locator}: ${count} failures\n`;
        });
        return report;
    }

    static reset(): void {
        this.failedLocators.clear();
    }
}

export default LocatorMonitor;
```

## Retry Wrapper

```typescript
// src/helper/util/retryHelper.ts

export async function retryAsync<T>(
    action: () => Promise<T>,
    maxAttempts: number = 3,
    delayMs: number = 1000
): Promise<T> {
    for (let i = 0; i < maxAttempts; i++) {
        try {
            return await action();
        } catch (error) {
            if (i < maxAttempts - 1) {
                await new Promise(resolve => setTimeout(resolve, delayMs));
            } else {
                throw error;
            }
        }
    }
    return await action(); // Final attempt, let exception propagate
}

export async function retryVoidAsync(
    action: () => Promise<void>,
    maxAttempts: number = 3,
    delayMs: number = 1000
): Promise<void> {
    await retryAsync(async () => {
        await action();
        return true;
    }, maxAttempts, delayMs);
}
```

## Best Practices

1. **Use data-testid as primary** - Most stable, under your control
2. **Add semantic fallbacks** - Role-based locators are resilient
3. **Avoid positional selectors** - `:nth-child()` breaks easily
4. **Test locators in isolation** - Verify each strategy works
5. **Log locator failures** - Track which locators need attention
6. **Review fragile locators regularly** - Fix before they break more tests
