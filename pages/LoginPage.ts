import { Page, expect } from '@playwright/test';

export class LoginPage {

    constructor(private page: Page) {}

    usernameInput = '#user-name';
    passwordInput = '#password';
    loginButton = '#login-button';
    productsTitle = '.title';
    errorMessage = '[data-test="error"]';

    async navigate() {
        await this.page.goto('https://www.saucedemo.com/');
    }

    async login(username: string, password: string) {
        /*add comment*/
        await this.page.fill(this.usernameInput, username);
        await this.page.fill(this.passwordInput, password);
        await this.page.click(this.loginButton);
    }

    async verifySuccessfulLogin() {
        await expect(this.page.locator(this.productsTitle))
            .toHaveText('Products');
    }

    async verifyInvalidLogin() {
        await expect(this.page.locator(this.errorMessage))
            .toBeVisible();
    }
}