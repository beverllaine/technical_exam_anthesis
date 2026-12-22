import { test } from '../fixtures/sauce_demo_fixtures.ts';
import { readExcel } from '../utils/excelReader.ts'
import productDetail from '../test-data/productDetail.json';
import checkoutInfo from '../test-data/checkoutInfo.json';

const getConvertedData: columnInExcel[] = readExcel('test-data/loginData.xlsx', 'Sheet1');
test.describe('Story 1- User Authentication ',{tag:['@regression','@login']}, () => {

    for (const data of getConvertedData) {
        test(`Story 1- User Authentication of ${data.username}`, async ({ loginpage, inventorypage }) => {
            await loginpage.gotoLogin();
            await loginpage.verifyLoginPageSuccessfullyLoaded();
            await loginpage.enterLoginCredential(data.username, data.password);
            
            if (data.login_run === 'success') {
                if (data.username === 'performance_glitch_user') {
                    await inventorypage.page.waitForTimeout(1000);
                }
                await inventorypage.verifySuccessfulLogin();
            }
            else {
                await loginpage.verifyFailedLogin();
            }

        });

    };

});
test.describe('Story 2- Purchase Flow',{tag:['@regression','@purchase-flow']}, () => {

    for (const data of getConvertedData) {
        test(`Story 2- Purchase flow of user ${data.username}`, async ({ loginpage, inventorypage, cartpage, checkoutpage }) => {
            await loginpage.gotoLogin();
            await loginpage.verifyLoginPageSuccessfullyLoaded();
            await loginpage.enterLoginCredential(data.username, data.password);
            if (data.username === 'locked_out_user') { //data.login_run === 'fail' && data.purchase_run === 'skip' && 
                await loginpage.verifyFailedLogin();
                return;
            }
            if (data.username === 'problem_user') {
                await inventorypage.verifySuccessfulLogin();
                await inventorypage.selectFirstProduct();
                await inventorypage.gotoCart();
                await cartpage.verifyProductInCart(productDetail.productName, productDetail.productDescription, productDetail.productPrice);
                await cartpage.proceedToCheckout();
                await checkoutpage.verifyCheckoutPage();
                await checkoutpage.enterCheckoutInformation(checkoutInfo.firstname, checkoutInfo.lastname, checkoutInfo.postalCode);
                await checkoutpage.verifyCheckoutYourInformationIsBlocked();
                return;
            }
            if ( data.username === 'standard_user' || data.username === 'visual_user' ) {
                await inventorypage.verifySuccessfulLogin();
                await inventorypage.selectFirstProduct();
                await inventorypage.gotoCart();
                await cartpage.verifyProductInCart(productDetail.productName, productDetail.productDescription, productDetail.productPrice);
                await cartpage.proceedToCheckout();
                await checkoutpage.verifyCheckoutPage();
                await checkoutpage.enterCheckoutInformation(checkoutInfo.firstname, checkoutInfo.lastname, checkoutInfo.postalCode);
                await checkoutpage.verifyCheckoutOverview(productDetail.productName, productDetail.productDescription,
                    productDetail.productPrice, checkoutInfo.paymentInformation, checkoutInfo.shippingInformation,
                    checkoutInfo.tax, checkoutInfo.total);
                await checkoutpage.clickFinish();
                await checkoutpage.verifyCheckoutComplete();
                return;

            }
            if ( data.username === 'error_user') {
                await inventorypage.verifySuccessfulLogin();
                await inventorypage.selectFirstProduct();
                await inventorypage.gotoCart();
                await cartpage.verifyProductInCart(productDetail.productName, productDetail.productDescription, productDetail.productPrice);
                await cartpage.proceedToCheckout();
                await checkoutpage.verifyCheckoutPage();
                await checkoutpage.enterCheckoutInformation(checkoutInfo.firstname, checkoutInfo.lastname, checkoutInfo.postalCode);
                await checkoutpage.verifyCheckoutOverview(productDetail.productName, productDetail.productDescription,
                    productDetail.productPrice, checkoutInfo.paymentInformation, checkoutInfo.shippingInformation,
                    checkoutInfo.tax, checkoutInfo.total);
                await checkoutpage.clickFinish();
                await checkoutpage.verifyCheckoutCompleteIsBlocked();
                return;
            }

            if ( data.username === 'performance_glitch_user') {
                await inventorypage.page.waitForTimeout(1000);
                await inventorypage.verifySuccessfulLogin();
                await inventorypage.selectFirstProduct();
                await inventorypage.gotoCart();
                await inventorypage.page.waitForTimeout(1000);
                await cartpage.verifyProductInCart(productDetail.productName, productDetail.productDescription, productDetail.productPrice);
                await cartpage.proceedToCheckout();
                await inventorypage.page.waitForTimeout(1000);
                await checkoutpage.verifyCheckoutPage();
                await checkoutpage.enterCheckoutInformation(checkoutInfo.firstname, checkoutInfo.lastname, checkoutInfo.postalCode);
                await inventorypage.page.waitForTimeout(1000);
                await checkoutpage.verifyCheckoutOverview(productDetail.productName, productDetail.productDescription,
                    productDetail.productPrice, checkoutInfo.paymentInformation, checkoutInfo.shippingInformation,
                    checkoutInfo.tax, checkoutInfo.total);
                await checkoutpage.clickFinish();
                await inventorypage.page.waitForTimeout(1000);
                await checkoutpage.verifyCheckoutComplete();
                return;
            }

        })

    }
});
