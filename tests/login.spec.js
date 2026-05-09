const { test } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const InventoryPage = require('../pages/InventoryPage');
const { getRows } = require('../utils/excelReader');

const loginData = getRows('LoginData');

test.describe('Login feature - Excel driven', () => {
  for (const data of loginData) {
    test(`${data.TestCaseId} - ${data.Scenario}`, async ({ page }) => {
      const loginPage = new LoginPage(page);
      const inventoryPage = new InventoryPage(page);

      await loginPage.open();
      await loginPage.login(data.Username, data.Password);

      if (data.ExpectedResult === 'SUCCESS') {
        await inventoryPage.assertLoaded();
      } else {
        await loginPage.assertLoginErrorContains(data.ExpectedMessage);
      }
    });
  }
});
