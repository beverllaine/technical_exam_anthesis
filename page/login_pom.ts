import {expect, Locator, Page} from '@playwright/test';

export class LoginPage{
    readonly page : Page;
    readonly headerText: Locator;
    readonly usernameField: Locator;
    readonly passwordField: Locator;
    readonly loginButton: Locator;
    readonly errorMessage: Locator;


    constructor(page : Page){
        this.page = page;
        this.headerText= page.locator("xpath=(//*[contains(text(), 'Swag Labs')])[2]");
        this.usernameField= page.locator("xpath=//*[@id='user-name']");
        this.passwordField= page.locator("xpath=//*[@id='password']");
        this.loginButton= page.locator("xpath=//*[@id='login-button']");
        this.errorMessage= page.locator("xpath=//*[@data-test='error']");
        
    }

    async gotoLogin(){
        await this.page.goto('https://www.saucedemo.com/')
    }

    async verifyLoginPageSuccessfullyLoaded(){
        const componentList = [this.headerText, this.usernameField,this.passwordField, this.loginButton];
        for (const item of componentList){
            await expect(item).toBeVisible();
        };
        
    }

    async enterLoginCredential(username: string, password: string){
        await this.usernameField.fill(username);
        await this.passwordField.fill(password);
        await this.loginButton.click();
    }

    async verifySuccessfulLogin(){
        await expect(this.page).toHaveURL(/\/inventory.html/)
    } 

    async verifyFailedLogin(){
        await expect(this.errorMessage).toBeVisible();
        await expect(this.errorMessage).toContainText('Epic sadface: Sorry, this user has been locked out.')
    }
}