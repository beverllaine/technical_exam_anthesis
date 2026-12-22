import {test as base} from '@playwright/test';
import { LoginPage } from '../page/login_pom';

type customizeFixture ={
    loginpage : LoginPage;
};

export const test = base.extend<customizeFixture>({
    loginpage : async({page}, use) =>{
        const loginpage = new LoginPage(page);
        await use(loginpage);   
    }
});

