import { test } from '../fixtures/login_fixtures.ts';
import { readExcel } from '../utils/excelReader.ts'

test.describe('Story 1',() =>{

    const getConvertedData : columnInExcel[]= readExcel('test-data/loginData.xlsx','Sheet1');
    for (const data of getConvertedData){
        test(`Login - ${data.username}`, async({loginpage})=>{
        await loginpage.gotoLogin();
        await loginpage.verifyLoginPageSuccessfullyLoaded();
        await loginpage.enterLoginCredential(data.username,data.password);
        if(data.expected_run == 'success'){
            await loginpage.verifySuccessfulLogin();
        }
        else{
            await loginpage.verifyFailedLogin();
        }

        });
    };
    
});