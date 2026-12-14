import { test, expect } from '../fixtures/pageFixtures';

test('user can log in and add an item to the cart', async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(inventoryPage.title).toHaveText('Products');

    await inventoryPage.addToCart('sauce-labs-backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');
});

test('locked out user sees an error', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login('locked_out_user', 'secret_sauce');
    await expect(loginPage.errorMessage).toContainText('locked out');
});

test('added item shows up in the cart', async ({ loginPage, inventoryPage, cartPage }) => {
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.addToCart('sauce-labs-backpack');

    await cartPage.open();
    await expect(cartPage.cartItems).toHaveCount(1);
    await expect(cartPage.cartItems).toContainText('Sauce Labs Backpack');
});