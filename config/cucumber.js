module.exports = {
    default: {
        require: ["src/**/*.ts"],
        requireModule: ["ts-node/register"],
        format: [
            "progress-bar",
            "html:test-results/cucumber-report.html",
            "json:test-results/cucumber-report.json",
        ],
        paths: ["src/test/features"],
        dryRun: false,
        strict: true,
        parallel: 8,
        retry: 0,
        timeout: 60000,
        formatOptions: {
            snippetInterface: "async-await",
        },
    },
};
