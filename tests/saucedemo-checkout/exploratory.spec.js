const { test, expect } = require('@playwright/test');
const path = require('path');

test('Manual exploratory checkout with screenshots', async ({ page }) => {
  const outDir = path.join(process.cwd(), 'test-results', 'screenshots');

  await page.goto('https://www.saucedemo.com');

  // Login
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
  await page.waitForSelector('.inventory_list');

  // Add two items to cart
  await page.click('#add-to-cart-sauce-labs-backpack');
  await page.click('#add-to-cart-sauce-labs-bolt-t-shirt');
  await page.click('.shopping_cart_link');
  await page.waitForSelector('.cart_item');
  await page.screenshot({ path: path.join(outDir, 'cart.png'), fullPage: true });

  // Checkout information page (empty fields -> error)
  await page.click('#checkout');
  await page.waitForSelector('#first-name');
  await page.screenshot({ path: path.join(outDir, 'checkout-info-empty.png'), fullPage: true });

  // Trigger missing-firstname error
  await page.fill('#last-name', 'User');
  await page.fill('#postal-code', '12345');
  await page.click('#continue');
  await page.waitForSelector('[data-test="error"]');
  await page.screenshot({ path: path.join(outDir, 'error-missing-firstname.png'), fullPage: true });

  // Fill correct info and continue
  await page.fill('#first-name', 'Test');
  await page.click('#continue');
  await page.waitForSelector('.checkout_summary_container');
  await page.screenshot({ path: path.join(outDir, 'overview.png'), fullPage: true });

  // Finish and capture confirmation
  await page.click('#finish');
  await page.waitForSelector('.complete-header');
  await page.screenshot({ path: path.join(outDir, 'confirmation.png'), fullPage: true });

  // Save a small note in the test output
  console.log('Screenshots saved to:', outDir);
});
