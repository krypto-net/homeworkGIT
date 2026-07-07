const loginPage = require('../pageobjects/login.page');

class LoginAction {
  async inputUsername(value) {
    await loginPage.usernameInput.setValue(value);
  }
  async inputPassword(value) {
    await loginPage.passwordInput.setValue(value);
  }
  async clickLogin() {
    await loginPage.loginButton.click();
  }
  async login(username, password) {
    await this.inputUsername(username);
    await this.inputPassword(password);
    await this.clickLogin();
    await driver.pause(1000);
  }
  async isErrorDisplayed() {
    await loginPage.errorMessage.waitForDisplayed({ timeout: 3000 });
    return loginPage.errorMessage.isDisplayed();
  }
}
module.exports = new LoginAction();