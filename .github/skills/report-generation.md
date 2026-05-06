# Test Report Generation Guidelines

## Report Types

| Report Type | Location | Format | Purpose |
|-------------|----------|--------|---------|
| Cucumber HTML Report | `test-results/{jobName}/html-report/` | HTML | Interactive BDD report |
| Cucumber JSON | `test-results/{jobName}/cucumber-report.json` | JSON | Raw test results |
| Rerun Report | `test-results/{jobName}/rerun-html-report/` | HTML | Failed scenario re-run results |
| Screenshots | `test-results/{jobName}/screenshots/` | PNG | Failure evidence |
| Logs | `test-results/{jobName}/logs/` | Log | Detailed execution logs |

## Configuration

### Cucumber Configuration (config/cucumber.js)

```javascript
const jobName = process.env.JOB_NAME || "local";

module.exports = {
    default: {
        requireModule: ["ts-node/register"],
        require: [
            "src/test/steps/**/*.ts",
            "src/hooks/**/*.ts"
        ],
        paths: ["src/test/features/**/*.feature"],
        format: [
            "progress-bar",
            `json:test-results/${jobName}/cucumber-report.json`,
            `rerun:test-results/${jobName}/@rerun.txt`
        ],
        formatOptions: {
            snippetInterface: "async-await"
        },
        publishQuiet: true
    }
};
```

## Report Generation Commands

```powershell
# Run tests (HTML report auto-generated via posttest script)
npm test

# Run tests with specific tag
cross-env ENV=preProd cucumber-js --config=config/cucumber.js --tags @smoke

# Run tests by tag using npm script
npm run test:login
npm run test:profile

# Re-run failed scenarios
npm run test:rerun
```

## HTML Report Generation Script

```javascript
// scripts/generate-html-report.js
const fs = require("fs");
const path = require("path");
const report = require("multiple-cucumber-html-reporter");

const jobName = process.env.JOB_NAME || "local";
const resultsDir = path.join("test-results", jobName);

// Ensure folders exist
[
    resultsDir,
    path.join(resultsDir, "logs"),
    path.join(resultsDir, "screenshots"),
    path.join(resultsDir, "html-report")
].forEach(dir => {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
});

// Generate HTML report
report.generate({
    jsonDir: resultsDir,
    reportPath: path.join(resultsDir, "html-report"),
    reportName: `Cucumber Test Report - ${jobName}`,
    pageTitle: `Cucumber Results - ${jobName}`,
    displayDuration: true,
    openReportInBrowser: false,
    metadata: {
        browser: { name: "chrome" },
        device: "Local / CI",
        platform: { name: process.platform }
    }
});
```

## Screenshot Capture on Failure

```typescript
// src/hooks/hooks.ts
import { After, Status } from "@cucumber/cucumber";
import { fixture } from "./pageFixture";
const fs = require("fs-extra");
const path = require("path");

const jobName = process.env.JOB_NAME || "local";

After(async function ({ pickle, result }) {
    if (result?.status === Status.FAILED) {
        const screenshotDir = path.join("test-results", jobName, "screenshots");
        fs.ensureDirSync(screenshotDir);

        const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
        const fileName = `${pickle.name.replace(/[^a-zA-Z0-9]/g, "_")}_${timestamp}.png`;
        const filePath = path.join(screenshotDir, fileName);

        const screenshot = await fixture.page.screenshot({
            path: filePath,
            fullPage: true
        });

        // Attach screenshot to report
        this.attach(screenshot, "image/png");
    }
});
```

## Azure Pipeline Integration

```yaml
# azure-pipelines.yml
trigger:
  - main
  - dev

pool:
  vmImage: "ubuntu-latest"

steps:
  - task: NodeTool@0
    inputs:
      versionSpec: "20.x"
    displayName: "Install Node.js"

  - script: npm ci
    displayName: "Install dependencies"

  - script: npx playwright install --with-deps chromium
    displayName: "Install Playwright browsers"

  - script: npm test
    displayName: "Run Cucumber tests"
    env:
      ENV: preProd
      JOB_NAME: $(Build.BuildId)
    continueOnError: true

  - task: PublishTestResults@2
    displayName: "Publish Test Results"
    inputs:
      testResultsFormat: "JUnit"
      testResultsFiles: "**/test-results/**/cucumber-report.xml"
      failTaskOnFailedTests: false

  - task: PublishPipelineArtifact@1
    displayName: "Publish HTML Report"
    inputs:
      targetPath: "test-results"
      artifact: "TestResults"
    condition: always()
```

## Package.json Scripts

```json
{
    "scripts": {
        "test": "cross-env ENV=preProd cucumber-js --config=config/cucumber.js || exit 0",
        "test:login": "cross-env ENV=preProd cucumber-js --config=config/cucumber.js --tags @login",
        "test:profile": "cross-env ENV=preProd cucumber-js --config=config/cucumber.js --tags @profile",
        "test:rerun": "cross-env ENV=preProd cucumber-js --config=config/cucumber.js --profile rerun",
        "posttest": "node scripts/generate-html-report.js"
    }
}
```

## Viewing Reports

1. **Local development**: After running `npm test`, open `test-results/local/html-report/index.html`
2. **CI/CD**: Download the TestResults artifact from the pipeline and open `html-report/index.html`
3. **Screenshots**: Check `test-results/{jobName}/screenshots/` for failure screenshots

## Report Best Practices

1. **Always generate multiple formats** - HTML for humans, JSON/XML for CI/CD
2. **Include screenshots on failure** - Capture full page for debugging
3. **Add metadata** - Include environment, browser, and build info
4. **Archive reports** - Keep historical reports for trend analysis
5. **Clean reports before run** - Delete old reports to avoid confusion
6. **Use Cucumber HTML Reporter** - Provides stakeholder-friendly BDD documentation
