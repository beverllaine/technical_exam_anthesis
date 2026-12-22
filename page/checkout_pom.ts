import {expect, Locator, Page} from '@playwright/test';

export class CheckoutPage{
    readonly page: Page;
    readonly firstnameCheckout: Locator;
    readonly lastnameCheckout: Locator;
    readonly postalCodeCheckout: Locator;
    readonly itemNameCheckout: Locator;
    readonly itemDescCheckout: Locator;
    readonly itemPriceCheckout: Locator;
    readonly paymentInfoCheckout: Locator;
    readonly shippingInfoCheckout: Locator;
    readonly itemTotalCheckout: Locator;
    readonly taxInTotal: Locator;
    readonly total: Locator;
    readonly successPurchaseMessage: Locator;
    readonly successPurchaseMessageSubtext: Locator;
    readonly errorInCheckoutYourInformation: Locator;

    readonly continueButton: Locator;
    readonly cancelButton: Locator;
    readonly finishButton: Locator;


    constructor(page : Page){
        this.page = page;
        this.firstnameCheckout = page.locator("xpath=//*[@id='first-name']");
        this.lastnameCheckout = page.locator("xpath=//*[@id='last-name']");
        this.postalCodeCheckout = page.locator("xpath=//*[@id='postal-code']");
        this.itemNameCheckout = page.locator("xpath=(//*[@data-test='inventory-item-name'])[1]");
        this.itemDescCheckout = page.locator("xpath=(//*[@data-test='inventory-item-desc'])[1]");
        this.itemPriceCheckout = page.locator("xpath=(//*[@data-test='inventory-item-price'])[1]");
        this.paymentInfoCheckout = page.locator("xpath=//*[@data-test='payment-info-value']");
        this.shippingInfoCheckout = page.locator("xpath=//*[@data-test='shipping-info-value']");
        this.itemTotalCheckout = page.locator("xpath=//*[@data-test='subtotal-label']");
        this.taxInTotal = page.locator("xpath=//*[@data-test='tax-label']");
        this.total = page.locator("xpath=//*[@data-test='total-label']");
        this.successPurchaseMessage = page.locator("xpath=//*[contains(text(),'Thank you for your order')]");
        this.successPurchaseMessageSubtext = page.locator("xpath=//*[contains(text(),'Your order has been dispatched, and will arrive just as fast as the pony can get there!')]");
        this.errorInCheckoutYourInformation = page.locator("xpath=//*[contains(text(),'Error: Last Name is required')]");
        
        this.continueButton = page.locator("xpath=//*[@id='continue']");
        this.cancelButton = page.locator("xpath=//*[@id='cancel']");
        this.finishButton = page.locator("xpath=//*[@id='finish']");

    }

    async verifyCheckoutPage(){
        const componentList = [this.firstnameCheckout,this.lastnameCheckout, this.postalCodeCheckout,this.continueButton, this.cancelButton];
        for(const item of componentList){
            await expect(item).toBeVisible();
        }
    }

    async enterCheckoutInformation(firstname: string, lastname: string, postal: string){
        await this.firstnameCheckout.fill(firstname);
        await this.lastnameCheckout.fill(lastname);
        await this.postalCodeCheckout.fill(postal);
        await this.continueButton.click();
    }

    async verifyCheckoutOverview(productname: string, productdescription: string, productprice: string, paymentinfo: string, shippinginfo: string,tax:string, total:string){
        await expect(this.itemNameCheckout).toContainText(productname);
        await expect(this.itemDescCheckout).toContainText(productdescription);
        await expect(this.itemPriceCheckout).toContainText(productprice);
        await expect(this.paymentInfoCheckout).toContainText(paymentinfo);
        await expect(this.shippingInfoCheckout).toContainText(shippinginfo);
        await expect(this.total).toContainText(total);
    }
    async clickFinish(){
        await this.finishButton.click();
    }

    async verifyCheckoutComplete(){
        await expect(this.successPurchaseMessage).toBeVisible();
        await expect(this.successPurchaseMessageSubtext).toBeVisible();
    }

    async verifyCheckoutYourInformationIsBlocked(){

        await expect(this.errorInCheckoutYourInformation).toBeVisible();
    }

    async verifyCheckoutCompleteIsBlocked(){
        await expect(this.page).not.toHaveURL(/\/checkout-complete\.html/);
    }

}