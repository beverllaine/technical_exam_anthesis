import {expect, Locator, Page} from '@playwright/test';

export class InventoryPage{
    readonly page: Page;
    readonly productTitle: Locator;
    readonly sideNav: Locator;
    readonly cartIcon: Locator;
    readonly firstProduct: Locator;
    readonly badgeCount: Locator;


    constructor(page : Page){
        this.page = page;
        this.productTitle = page.locator("xpath=//*[contains(text(),'Products')]");
        this.sideNav = page.locator("xpath=(//*[@id='menu_button_container']//button)[1]");
        this.cartIcon = page.locator("xpath=//*[@id='shopping_cart_container']//a");
        this.firstProduct = page.locator("xpath=(//*[@data-test='inventory-item'])[1]//button");
        this.badgeCount = page.locator("xpath=//*[@data-test='shopping-cart-badge']");

    }

    async verifySuccessfulLogin(){
        
        const componentList= [this.productTitle, this.sideNav, this.cartIcon, this.firstProduct];
        for (const item of componentList){
            await expect(item).toBeVisible();
        }
        await expect(this.page).toHaveURL(/\/inventory.html/)
    }

    async selectFirstProduct(){
        await this.firstProduct.click();
        await expect(this.firstProduct).toContainText('Remove');  
        await expect(this.badgeCount).toContainText('1');      
    }

    async gotoCart(){
        await this.cartIcon.click();

    }

}