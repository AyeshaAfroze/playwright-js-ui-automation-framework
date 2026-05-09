const { test } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const InventoryPage = require('../pages/InventoryPage');
const CartPage = require('../pages/CartPage');
const CheckoutPage = require('../pages/CheckoutPage');
const { getRow, getRows } = require('../utils/excelReader');

const validUser = getRow('LoginData', row => row.ExpectedResult === 'SUCCESS');
const checkoutData = getRows('CheckoutData');
const product = getRow('Products', row => row.UseForCheckout === 'YES');

async function goToCheckout(page) {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);

  await loginPage.open();
  await loginPage.login(validUser.Username, validUser.Password);
  await inventoryPage.assertLoaded();
  await inventoryPage.addProductToCart(product.ProductName);
  await inventoryPage.openCart();
  await cartPage.checkout();
}

test.describe('Checkout feature - Excel driven', () => {
  for (const data of checkoutData) {
    test(`${data.TestCaseId} - ${data.Scenario}`, async ({ page }) => {
      const checkoutPage = new CheckoutPage(page);

      await goToCheckout(page);
      await checkoutPage.fillCustomerInfo(data.FirstName, data.LastName, data.PostalCode);
      await checkoutPage.continue();

      if (data.ExpectedResult === 'SUCCESS') {
        await checkoutPage.finish();
        await checkoutPage.assertOrderCompleted();
      } else {
        await checkoutPage.assertErrorContains(data.ExpectedMessage);
      }
    });
  }
});
