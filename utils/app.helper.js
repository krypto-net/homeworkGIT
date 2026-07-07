const APP_ID = 'com.swaglabsmobileapp';

class AppHelper {
  async launch() {
    await driver.execute('mobile: activateApp', { appId: APP_ID });
  }
  async close() {
    await driver.execute('mobile: terminateApp', { appId: APP_ID });
  }
  async reset() {
    await driver.execute('mobile: terminateApp', { appId: APP_ID });
    await driver.execute('mobile: clearApp', { appId: APP_ID });
    await driver.execute('mobile: activateApp', { appId: APP_ID });
  }
}
module.exports = new AppHelper();