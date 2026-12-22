import { test } from '../fixtures/sauce_demo_fixtures.ts';
import { readExcel } from '../utils/excelReader.ts'

test.describe('Story 1',() =>{

    const getConvertedData : columnInExcel[]= readExcel('test-data/loginData.xlsx','Sheet1');
    for (const data of getConvertedData){
        test(`Login - ${data.username}`, async({loginpage, inventorypage})=>{
        await loginpage.gotoLogin();
        await loginpage.verifyLoginPageSuccessfullyLoaded();
        await loginpage.enterLoginCredential(data.username,data.password);
        if(data.expected_run === 'success'){
            if(data.username === 'performance_glitch_user'){
                await inventorypage.page.waitForTimeout(1000);
            }
            await inventorypage.verifySuccessfulLogin();
        }
        else{
            await loginpage.verifyFailedLogin();
        }

        });
    };
    
});