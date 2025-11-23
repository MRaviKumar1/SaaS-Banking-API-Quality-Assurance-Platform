module.exports = {
  testEnvironment: 'node',
  reporters: [
    "default",
    ["jest-html-reporters", {
      "publicPath": "./reports/jest-html",
      "filename": "report.html",
      "expand": true
    }]
  ],
  testTimeout: 30000
};
