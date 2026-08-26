const { beforeRunHook, afterRunHook } = require("cypress-mochawesome-reporter/lib");
const { reportMerger } = require("./report-merger");

module.exports = (on, config) => {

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
