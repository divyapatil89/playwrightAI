# Saucedemo Checkout Test Plan

Based on SCRUM-101 (E-commerce Checkout) user story.

## Summary

- Application: https://www.saucedemo.com
- Test accounts: `standard_user` / `secret_sauce`
- Scope: Cart review, checkout information, order overview, order completion, validation/error handling

## Test Scenarios

### TC-01: Happy Path - Complete Checkout

- Preconditions: User is logged in and has at least one item in cart
- Steps:
  1. Login with valid credentials
  2. Add product(s) to cart
  3. Open cart and verify items and totals
  4. Click `Checkout`
  5. Enter valid First Name, Last Name, Zip/Postal Code
  6. Continue to Overview and verify items, payment/shipping info, subtotal/tax/total
  7. Click `Finish` and verify order confirmation and `Back Home` button
- Expected Results: Order completes successfully and cart is cleared

### TC-02: Validation - Missing Required Fields

- Preconditions: On Checkout Information page
- Steps:
  1. Leave First Name empty, fill others
  2. Click `Continue`
  3. Repeat for Last Name and Zip/Postal Code
- Expected Results: Appropriate error message shown for the missing field; cannot proceed

### TC-03: Validation - Invalid Data

- Steps:
  1. Enter special characters in name fields or invalid postal code
  2. Click `Continue`
- Expected Results: Validation prevents progress and shows meaningful errors

### TC-04: Navigation - Cancel Checkout

- Steps:
  1. From Checkout Overview, click `Cancel`
  2. Verify return to Cart with items intact
- Expected Results: User returned to cart and can continue shopping

### TC-05: Cart Constraints

- Steps:
  1. Attempt to access Checkout with empty cart
- Expected Results: Access denied or prompt to add items

## Test Data

- User: `standard_user` / `secret_sauce`
- Use multiple products: Sauce Labs Backpack, Sauce Labs Bolt T-Shirt

## Notes

- Prefer stable selectors (IDs, data-test attributes) for automation
- Capture screenshots at failure points and key steps
- Run tests across Chromium, Firefox, and WebKit
