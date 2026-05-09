const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const InventoryPage = require('../pages/InventoryPage');
const CartPage = require('../pages/CartPage');
const { getRow, getRows } = require('../utils/excelReader');

const validUser = getRow('LoginData', row => row.ExpectedResult === 'SUCCESS');
const productData = getRows('Products');

test.describe('Inventory and cart feature', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login(validUser.Username, validUser.Password);
    await new InventoryPage(page).assertLoaded();
  });

  test('INV-001 - Add single product to cart', async ({ page }) => {
    const product = productData[0];
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await inventoryPage.addProductToCart(product.ProductName);
    await inventoryPage.assertCartCount(1);
    await inventoryPage.openCart();
    await cartPage.assertProductVisible(product.ProductName);
    await cartPage.assertCartItemCount(1);
  });

  test('INV-002 - Product sorting by price low to high', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.sortBy('lohi');
    const displayedPrices = await inventoryPage.getDisplayedProductPrices();
    const sortedPrices = [...displayedPrices].sort((a, b) => a - b);

    expect(displayedPrices).toEqual(sortedPrices);
  });
});
