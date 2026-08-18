const { defineConfig } = require("cypress");
//const { reportMerger } = require("./report-merger"); --- need to review
const { beforeRunHook, afterRunHook } = require("cypress-mochawesome-reporter/lib");

module.exports = defineConfig({
  allowCypressEnv: true,

  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
      on('before:run', async (details) => {
        console.log('override before:run');
        await beforeRunHook(details);
      });

      on('after:run', async () => {
        console.log('override after:run');
        await afterRunHook();
        await reportMerger();
      });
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
