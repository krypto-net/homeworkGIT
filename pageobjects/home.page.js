class HomePage {
  get burgerMenu()   { return $('~test-Menu'); }
  get logoutButton() { return $('~test-LOGOUT'); }

  get sortToggle() {
    return $('//android.view.ViewGroup[@content-desc="test-Modal Selector Button"]/android.view.ViewGroup/android.view.ViewGroup/android.widget.ImageView');
  }

  sortOption(type) {
    const options = {
      nameAZ:       '//android.widget.TextView[@text="Name (A to Z)"]',
      nameZA:       '//android.widget.TextView[@text="Name (Z to A)"]',
      priceLowHigh: '//android.widget.TextView[@text="Price (low to high)"]',
      priceHighLow: '//android.widget.TextView[@text="Price (high to low)"]',
    };
    return $(options[type]);
  }

  get productNames()  { return $$('~test-Item title'); }
  get productPrices()  { return $$('~test-Price'); }

  addToCartButton(index = 0) {
    return $$('~test-ADD TO CART')[index];
  }
}
module.exports = new HomePage();