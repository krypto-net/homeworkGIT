exports.config = {
  runner: 'local',
  port: 4723,
  specs: ['./test/specs/**/*.js'],
  exclude: [],
  maxInstances: 1,
  capabilities: [{
    platformName: 'Android',
    maxInstances: 1,
    'appium:deviceName': 'emulator-5554',
    'appium:platformVersion': '16',
    'appium:automationName': 'UiAutomator2',
    'appium:app': './app/sauce-labs.2.7.1.apk',
    'appium:appWaitActivity': 'com.swaglabsmobileapp.*',
    'appium:autoGrantPermissions': true,
    'appium:noReset': false,
    'appium:fullReset': true,
    'appium:newCommandTimeout': 30000
  }],
  logLevel: 'info',
  bail: 0,
  reporters: [
  'spec',
  ['allure', {
    outputDir: './reports/allure-results',
    disableWebdriverStepsReporting: true,
    disableWebdriverScreenshotsReporting: false,
    useCucumberStepReporter: false
  }]
],
}