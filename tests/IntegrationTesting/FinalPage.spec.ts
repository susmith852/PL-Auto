import {test, expect} from "@playwright/test";
import {CheckOutPage} from "../../pages/CheckOutPage";
import {BASE_URL, USERNAME, PASSWORD} from "../../utils/envConfig";
import {LoginPage} from "../../pages/LoginPage";
import {ProductPage} from "../../pages/ProductPage";
import {CartPage} from "../../pages/CartPage";

import {checkoutData} from "../../test-data/checkoutData";
import { CheckOutOverviewPage } from "../../pages/checkOutOverviewPage";
import { FinalPage } from "../../pages/FinalPage";


test.describe("CheckOut Page Tests", () => {
    let loginPage: LoginPage;
    let productPage: ProductPage;
    let cartPage: CartPage;
    let checkOutPage: CheckOutPage; 
    let checkOutOverviewPage: CheckOutOverviewPage;
    let finalPage : FinalPage;

    test.beforeEach(async ({page}) => {
        loginPage = new LoginPage(page);
        productPage = new ProductPage(page);
        cartPage = new CartPage(page);
        checkOutPage = new CheckOutPage(page);
        checkOutOverviewPage = new CheckOutOverviewPage(page);
        finalPage = new FinalPage(page);

        await page.goto(BASE_URL);
        await loginPage.Login(USERNAME, PASSWORD);
        await expect(page).toHaveURL(BASE_URL + "/inventory.html");
        await productPage.addFirstProductToCart();
        await productPage.clickCartLink();
        await expect(page).toHaveURL(BASE_URL + "/cart.html");
        await cartPage.clickCheckoutButton();
        await checkOutPage.fillCheckoutForm(checkoutData.firstName, checkoutData.lastName, checkoutData.postalCode);
        await checkOutPage.clickContinueButton();
        await checkOutOverviewPage.clickFinishButton();

       
    })

    test("Validate checkout overview page UI and URL", async ({page})=>{
        await expect(page).toHaveURL('https://www.saucedemo.com/checkout-complete.html');
        const elements = await finalPage.getFinalPageElements();

        await expect(elements.pageInfo).toBeVisible();
        await expect(elements.successMsg).toBeVisible();
    })

    test('Validate the success message-- This done from PL-Auto',async({page})=>{
        const message = await finalPage.getSuccessMessageText();
        expect(message).toBe("Thank you for your order!");
    })

    test("Validate Back Button -- Changed by Susmith 20-12-2026", async({page})=>{

        await finalPage.clickOnBackToButton();
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    })

})