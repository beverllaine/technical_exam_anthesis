import {expect, Locator, Page} from '@playwright/test';

export class CartPage{
    readonly page: Page;
    readonly itemName: Locator;
    readonly itemDesc: Locator;
    readonly itemPrice: Locator;
    readonly itemRemoveButton: Locator;
    readonly checkoutButton: Locator;
    readonly continueShoppingButton: Locator;


    constructor(page : Page){
        this.page = page;
        this.itemName = page.locator("xpath=(//*[@data-test='inventory-item-name'])[1]");
        this.itemDesc = page.locator("xpath=(//*[@data-test='inventory-item-desc'])[1]");
        this.itemPrice = page.locator("xpath=(//*[@data-test='inventory-item-price'])[1]");
        this.itemRemoveButton = page.locator("xpath=//*[@id='remove-sauce-labs-backpack']");
        
        this.checkoutButton = page.locator("xpath=//*[@id='checkout']");
        this.continueShoppingButton = page.locator("xpath=//*[@id='continue-shopping']");

    }
    
    async verifyProductInCart(name: string, description: string, price: string){
        await expect(this.itemName).toBeVisible();
        await expect(this.itemName).toContainText(name);
        await expect(this.itemDesc).toContainText(description);
        await expect(this.itemPrice).toContainText(price);
        const componentList = [this.itemRemoveButton,this.checkoutButton, this.continueShoppingButton];
        for(const item of componentList){
            await expect(item).toBeVisible();
        }
    }
    
    async proceedToCheckout(){
        await this.checkoutButton.click();
    }

}