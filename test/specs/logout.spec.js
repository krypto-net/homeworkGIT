const appHelper = require('../../utils/app.helper');
const loginAction = require('../../actions/login.action');
const homeAction = require('../../actions/home.action');
const credentials = require('../../test_data/credentials').default;

describe('Logout Scenario', () => {
  beforeEach(async () => {
    await appHelper.launch();
    const { username, password } = credentials.standard_user;
    await loginAction.login(username, password);
  });

  afterEach(async function () {
    if (this.currentTest?.state === 'failed') {
      await driver.saveScreenshot(
        `./reports/screenshots/${this.currentTest.title}.png`
      );
    }
  });

  after(async () => {
    await appHelper.close();
  });

  it('should logout successfully', async () => {
    await homeAction.logout();
    const isHome = await homeAction.isHomeDisplayed();
    expect(isHome).toBe(false);
  });
});