const { defineConfig } = require("cypress");
//const { reportMerger } = require("./cypress/plugins/report-merger"); 
//const { beforeRunHook, afterRunHook } = require("cypress-mochawesome-reporter/lib");

module.exports = defineConfig({
  allowCypressEnv: true,

  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
      require('cypress-mochawesome-reporter/plugin')(on);

    }
  },
  "env": {
    baseUrl: "https://serverest.dev/",
    baseUrlFront: "https://front.serverest.dev/"
  },
  //reporter: 'cypress-mochawesome-reporter',
  //reporter: 'mocha-junit-reporter',
  reporter: 'cypress-multi-reporters',
  reporterOptions: {
    reporterEnabled: 'cypress-mochawesome-reporter, mocha-junit-reporter',
    cypressMochawesomeReporterOptions: {
      reportDir: 'cypress/reports',
      charts: true,
      reportPageTitle: 'CI&T Tech Interview',
      embeddedScreeshots: true,
      inlineAssets: true,
      saveAllAttempts: false
    },
    mochaJunitReporterReporterOptions: {
      mochaFile: 'cypress/reports/junit/results-[hash].xml',
      toConsole: false,
    }
  },
  "screenshotOnRunFailure": false,
  "chromeWebSecurity": false
});
