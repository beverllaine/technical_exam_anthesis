import {expect, Locator, Page} from '@playwright/test';

export class InventoryPage{
    readonly page: Page;
    readonly productTitle: Locator;
    readonly sideNav: Locator;
    readonly cartIcon: Locator;


    constructor(page : Page){
        this.page = page;
        this.productTitle = page.locator("xpath=//*[contains(text(),'Products')]");
        this.sideNav = page.locator("xpath=(//*[@id='menu_button_container']//button)[1]");
        this.cartIcon = page.locator("xpath=//*[@id='shopping_cart_container']//a");

    }

    async verifySuccessfulLogin(){
        const componentList= [this.productTitle, this.sideNav, this.cartIcon];
        for (const item of componentList){
            await expect(item).toBeVisible();
        }
        await expect(this.page).toHaveURL(/\/inventory.html/)
    }
}