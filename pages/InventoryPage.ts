import { Page, expect } from '@playwright/test';

export class InventoryPage {

    constructor(private page: Page) {}

    backpackAddBtn = '#add-to-cart-sauce-labs-backpack';
    cartBadge = '.shopping_cart_badge';
    burgerMenu = '#react-burger-menu-btn';
    logoutLink = '#logout_sidebar_link';

    async addBackpackToCart() {
        await this.page.click(this.backpackAddBtn);
    }

    async verifyCartCount(count: string) {
        await expect(this.page.locator(this.cartBadge))
            .toHaveText(count);
    }

    async logout() {
        await this.page.click(this.burgerMenu);
        await this.page.click(this.logoutLink);
    }
}