const path = require('path');
const { mergeFiles } = require('junit-report-merger');

async function reportMerger() {
    console.log(__dirname)
    const outputFile = path.join(__dirname, '../reports', 'junit.xml')
    const inputFiles = ['../cypress/reports/junit/*.xml']

    try {
        await mergeFiles(outputFile, inputFiles)
        console.log('Junit reports merged, check cypress/reports/junit.xml')
    } catch (error) {
        console.log(error)
    }
};

module.exports = {
    reportMerger
};