# Copilot Skills for NewCropRegressionTests Automation

This folder contains detailed guidelines for generating and maintaining test automation code. Read the specific file relevant to your current task.

## Skills Index

| File | Purpose |
|------|---------|
| [folder-structure.md](folder-structure.md) | Project folder structure and file organization |
| [feature-file-guidelines.md](feature-file-guidelines.md) | Writing Gherkin feature files |
| [step-definition-guidelines.md](step-definition-guidelines.md) | Creating step definitions |
| [page-object-guidelines.md](page-object-guidelines.md) | Page objects, locators, and functions |
| [report-generation.md](report-generation.md) | Test reporting with Cucumber HTML Reporter |
| [self-healing.md](self-healing.md) | Self-healing locator strategies |
| [code-review.md](code-review.md) | Reviewing test automation code |

## Quick Reference

- **Feature files**: `src/test/features/*.feature`
- **Step definitions**: `src/test/steps/*Steps.ts`
- **Page objects**: `src/pages/*.ts`
- **Hooks**: `src/hooks/*.ts`
- **Config**: `config/cucumber.js`, `package.json`

## Technology Stack

- **Framework**: Cucumber.js (BDD for Node.js)
- **Browser Automation**: Playwright
- **Language**: TypeScript
- **Assertions**: Playwright's expect
- **Reporting**: multiple-cucumber-html-reporter
