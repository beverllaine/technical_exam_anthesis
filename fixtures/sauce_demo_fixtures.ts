import {test as base} from '@playwright/test';
import { LoginPage } from '../page/login_pom';
import { InventoryPage } from '../page/inventory_pom';

type customizeFixture ={
    loginpage : LoginPage;
    inventorypage : InventoryPage;
};

export const test = base.extend<customizeFixture>({
    loginpage : async({page}, use) =>{
        const loginpage = new LoginPage(page);
        await use(loginpage);   
    },
    inventorypage : async({page}, use)=>{
        const inventorypage = new InventoryPage(page);
        await use(inventorypage);
    }
});

