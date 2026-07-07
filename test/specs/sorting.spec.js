const appHelper = require('../../utils/app.helper');
const loginAction = require('../../actions/login.action');
const homeAction = require('../../actions/home.action');
const credentials = require('../../test_data/credentials').default;

describe('Sorting Scenario', () => {
  beforeEach(async () => {
    await appHelper.reset();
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

  it('should sort products by name (A to Z)', async () => {
    await homeAction.sortBy('nameAZ');
    const names = await homeAction.getProductNames();
    const sorted = [...names].sort((a, b) => a.localeCompare(b));
    expect(names).toEqual(sorted);
  });

  it('should sort products by price (low to high)', async () => {
    await homeAction.sortBy('priceLowHigh');
    const prices = await homeAction.getProductPrices();
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  });
});