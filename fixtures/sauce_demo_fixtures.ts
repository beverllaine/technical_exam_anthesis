import {test as base} from '@playwright/test';
import { LoginPage } from '../page/login_pom';
import { InventoryPage } from '../page/inventory_pom';
import { CartPage } from '../page/cart_pom';
import { CheckoutPage } from '../page/checkout_pom';

type customizeFixture ={
    loginpage : LoginPage;
    inventorypage : InventoryPage;
    cartpage : CartPage;
    checkoutpage : CheckoutPage;
};

export const test = base.extend<customizeFixture>({
    loginpage : async({page}, use) =>{
        const loginpage = new LoginPage(page);
        await use(loginpage);   
    },
    inventorypage : async({page}, use)=>{
        const inventorypage = new InventoryPage(page);
        await use(inventorypage);
    },
    cartpage : async({page}, use)=>{
        const cartpage = new CartPage(page);
        await use(cartpage);
    },
    checkoutpage : async({page}, use)=>{
        const checkoutpage = new CheckoutPage(page);
        await use(checkoutpage);
    }
});

