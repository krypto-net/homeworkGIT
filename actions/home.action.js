const homePage = require('../pageobjects/home.page');

class HomeAction {
  async openMenu() {
    await homePage.burgerMenu.waitForDisplayed({ timeout: 3000 });
    await homePage.burgerMenu.click();
  }

  async logout() {
    await this.openMenu();
    await homePage.logoutButton.waitForDisplayed({ timeout: 3000 });
    await homePage.logoutButton.click();
  }

  async sortBy(type) {
    await homePage.sortToggle.waitForDisplayed({ timeout: 3000 });
    await homePage.sortToggle.click();

    const option = homePage.sortOption(type);
    await option.waitForDisplayed({ timeout: 3000 });
    await option.click();
  }

  async getProductNames() {
    const items = await homePage.productNames;
    const names = [];
    for (const item of items) {
      names.push(await item.getText());
    }
    return names;
  }

  async getProductPrices() {
    const items = await homePage.productPrices;
    const prices = [];
    for (const item of items) {
      const text = await item.getText();
      prices.push(parseFloat(text.replace('$', '')));
    }
    return prices;
  }

  async addToCart(index = 0) {
    await homePage.addToCartButton(index).click();
  }

  async isHomeDisplayed() {
    return homePage.burgerMenu.isDisplayed();
  }

  async swipeUp() {
    const { width, height } = await driver.getWindowSize();
    await driver.touchPerform([
      { action: 'press', options: { x: width / 2, y: height * 0.8 } },
      { action: 'moveTo', options: { x: width / 2, y: height * 0.2 } },
      { action: 'release' }
    ]);
  }
}
module.exports = new HomeAction();