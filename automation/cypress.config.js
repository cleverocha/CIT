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
  }
});
