const { test, expect } = require('@playwright/test');

test.describe('Saucedemo checkout - Validation', () => {
  test('Shows error when required fields are missing', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');

    await page.click('#add-to-cart-sauce-labs-backpack');
    await page.click('.shopping_cart_link');
    await page.click('#checkout');

    // Leave first name empty
    await page.fill('#last-name', 'User');
    await page.fill('#postal-code', '12345');
    await page.click('#continue');
    await expect(page.locator('[data-test="error"]')).toBeVisible();

    // Fill first name and clear postal code
    await page.fill('#first-name', 'Test');
    await page.fill('#postal-code', '');
    await page.click('#continue');
    await expect(page.locator('[data-test="error"]')).toBeVisible();
  });
});
