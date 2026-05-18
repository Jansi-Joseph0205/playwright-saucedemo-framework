import { test } from '../../fixtures/baseFixture';
import { users } from '../../utils/testData';

test('Add Product To Cart', async ({
    loginPage,
    inventoryPage,
    cartPage
}) => {

    await loginPage.navigate();

    await loginPage.login(
        users.standardUser.username,
        users.standardUser.password
    );

    await inventoryPage.addBackpackToCart();

    await inventoryPage.verifyCartCount('1');

    await cartPage.openCart();

    await cartPage.verifyCartItem('Sauce Labs Backpack');
});