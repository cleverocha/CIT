const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: true,

  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    }
  },
  "env": {
    baseUrl: "https://serverest.dev/",
    baseUrlFront: "https://front.serverest.dev/"
  },
  "reporter": "cypress-multi-reporters",
  "reporterOptions": {
    "reporterEnabled": "cypress-mochawesome-reporter, mocha-junit-reporter",
    "cypressMochawesomeReporterOptions": {
      "reportDir": "cypress/reports",
      "charts": true,
      "reportPageTitle": "CI&T Tech Interview",
      "embeddedScreeshots": true,
      "inlineAssets": true
    },
    "mochaJunitReporterReporterOptions": {
      "mochaFile": "cypress/reports/junit/results-[hash].xml"
    }
  },
  "screenshotOnRunFailure": false,
  "chromeWebSecurity": false
});
