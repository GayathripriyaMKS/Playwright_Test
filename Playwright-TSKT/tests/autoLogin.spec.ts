import { test, expect } from '../fixtures/pageFixtures';

test('starts already logged in', async ({ loggedInInventory }) => {
    await expect(loggedInInventory.title).toHaveText('Products');

    await loggedInInventory.addToCart('sauce-labs-bike-light');
    await expect(loggedInInventory.cartBadge).toHaveText('1');
});