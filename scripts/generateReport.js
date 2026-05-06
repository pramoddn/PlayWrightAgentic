const reporter = require("multiple-cucumber-html-reporter");
const path = require("path");
const fs = require("fs");

// Ensure test-results directory exists
if (!fs.existsSync("test-results")) {
    fs.mkdirSync("test-results", { recursive: true });
}

const options = {
    theme: "bootstrap",
    jsonFile: "test-results/cucumber-report.json",
    output: "test-results/cucumber-report.html",
    reportSuiteAsScenarios: true,
    scenarioTimestamp: true,
    launchReport: false,
    metadata: {
        "App Version": "1.0.0",
        "Test Environment": process.env.ENV || "preProd",
        "Browser": process.env.BROWSER || "chromium",
        "Platform": process.platform,
        "Execution Time": new Date().toISOString(),
    },
};

try {
    reporter.generate(options);
    console.log("HTML Report generated successfully at test-results/cucumber-report.html");
} catch (error) {
    console.error("Error generating report:", error);
    process.exit(1);
}
