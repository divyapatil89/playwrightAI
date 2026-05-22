const { test, expect } = require('@playwright/test');

test.describe('Saucedemo checkout - Happy Path', () => {
  test('Complete checkout successfully', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');

    // Login
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');

    // Add item(s) to cart
    await page.click('#add-to-cart-sauce-labs-backpack');
    await page.click('.shopping_cart_link');

    // Verify cart has items
    await expect(page.locator('.cart_item')).toHaveCount(1);

    // Checkout flow
    await page.click('#checkout');
    await page.fill('#first-name', 'Test');
    await page.fill('#last-name', 'User');
    await page.fill('#postal-code', '12345');
    await page.click('#continue');

    // Overview checks
    await expect(page.locator('.cart_item')).toHaveCount(1);
    await expect(page.locator('.summary_subtotal_label')).toContainText('Item total');

    // Finish order
    await page.click('#finish');
    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
    await expect(page.locator('#back-to-products')).toBeVisible();
  });
});
