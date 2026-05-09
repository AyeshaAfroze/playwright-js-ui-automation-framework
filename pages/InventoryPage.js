const { expect } = require('@playwright/test');
const BasePage = require('./BasePage');

class InventoryPage extends BasePage {
  constructor(page) {
    super(page);
    this.title = page.locator('[data-test="title"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.productNames = page.locator('[data-test="inventory-item-name"]');
    this.productPrices = page.locator('[data-test="inventory-item-price"]');
  }

  async assertLoaded() {
    await expect(this.page).toHaveURL(/inventory\.html/);
    await expect(this.title).toHaveText('Products');
  }

  async addProductToCart(productName) {
    const productCard = this.page.locator('[data-test="inventory-item"]').filter({ hasText: productName });
    await expect(productCard).toBeVisible();
    await productCard.locator('button').click();
  }

  async openCart() {
    await this.cartLink.click();
  }

  async assertCartCount(count) {
    await expect(this.cartBadge).toHaveText(String(count));
  }

  async sortBy(optionValue) {
    await this.sortDropdown.selectOption(optionValue);
  }

  async getDisplayedProductNames() {
    return this.productNames.allTextContents();
  }

  async getDisplayedProductPrices() {
    const prices = await this.productPrices.allTextContents();
    return prices.map(price => Number(price.replace('$', '')));
  }
}

module.exports = InventoryPage;
