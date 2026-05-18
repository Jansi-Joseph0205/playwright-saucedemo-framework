import { test } from '../../fixtures/baseFixture';
import { users } from '../../utils/testData';

test('Invalid Login Test', async ({ loginPage }) => {

    await loginPage.navigate();

    await loginPage.login(
        users.lockedUser.username,
        users.lockedUser.password
    );

    await loginPage.verifyInvalidLogin();
});