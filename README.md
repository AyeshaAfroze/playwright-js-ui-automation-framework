# Demo Playwright JavaScript Automation Framework

## Tech Stack

- JavaScript
- Playwright Test
- Page Object Model

## Application Under Test

SauceDemo: https://www.saucedemo.com

## Project Structure

```text
playwright-js-framework/
├── .github/workflows/playwright.yml
├── config/
├── docs/TestStrategy.md
├── pages/
│   ├── BasePage.js
│   ├── LoginPage.js
│   ├── InventoryPage.js
│   ├── CartPage.js
│   └── CheckoutPage.js
├── test-data/testData.xlsx
├── tests/
│   ├── login.spec.js
│   ├── inventory.spec.js
│   └── checkout.spec.js
├── utils/
│   ├── excelReader.js
│   └── testHelpers.js
├── playwright.config.js
├── package.json
└── README.md
```


## Useful Commands

```bash
npm test
npm run test:headed
npm run test:ui
npm run test:chromium
npm run test:firefox
npm run report
```
