import { test } from '../../fixtures/baseFixture';
import { users } from '../../utils/testData';

test('Valid Login Test', async ({ loginPage }) => {

    await loginPage.navigate();

    await loginPage.login(
        users.standardUser.username,
        users.standardUser.password
    );

    await loginPage.verifySuccessfulLogin();
});