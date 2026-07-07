const appHelper = require('../../utils/app.helper');
const loginAction = require('../../actions/login.action');
const homeAction = require('../../actions/home.action');
const credentials = require('../../test_data/credentials').default;

describe('Login Scenario', () => {
  beforeEach(async () => {
    await appHelper.reset();
  });

  afterEach(async () => {
  const isHome = await homeAction.isHomeDisplayed().catch(() => false);
  if (isHome) {
    await homeAction.logout();
  }
});

  afterEach(async function () {
    if (this.currentTest?.state === 'failed') {
      await driver.takeScreenshot();
      await driver.saveScreenshot(
        `./reports/screenshots/${this.currentTest.title}.png`
      );
    }
  });

  after(async () => {
    await appHelper.close();
  });

  it('should login successfully with valid credentials', async () => {
    const { username, password } = credentials.standard_user;
    await loginAction.login(username, password);
    const isHome = await homeAction.isHomeDisplayed();
    expect(isHome).toBe(true);
  });

  it('should show error message with invalid credentials', async () => {
    const { username, password } = credentials.invalid_user;
    await loginAction.login(username, password);
    const isError = await loginAction.isErrorDisplayed();
    expect(isError).toBe(true);
  });
});