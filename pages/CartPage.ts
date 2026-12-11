import { Page, expect } from '@playwright/test';

export class CartPage {

    constructor(private page: Page) {}

    cartLink = '.shopping_cart_link';
    cartItem = '.inventory_item_name';

    async openCart() {
        /*add comment by copilot*/
        await this.page.click(this.cartLink);
    }

    async verifyCartItem(itemName: string) {
        await expect(this.page.locator(this.cartItem))
            .toContainText(itemName);
    }
}