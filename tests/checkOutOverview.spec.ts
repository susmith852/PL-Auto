import {test, expect} from "@playwright/test";
import {CheckOutPage} from "../pages/CheckOutPage";
import {BASE_URL, USERNAME, PASSWORD} from "../utils/envConfig";
import {LoginPage} from "../pages/LoginPage";
import {ProductPage} from "../pages/ProductPage";
import {CartPage} from "../pages/CartPage";

import {checkoutData} from "../test-data/checkoutData";
import { CheckOutOverviewPage } from "../pages/checkOutOverviewPage";


test.describe("CheckOut Page Tests", () => {
    let loginPage: LoginPage;
    let productPage: ProductPage;
    let cartPage: CartPage;
    let checkOutPage: CheckOutPage; 
    let checkOutOverviewPage: CheckOutOverviewPage;

    test.beforeEach(async ({page}) => {
        loginPage = new LoginPage(page);
        productPage = new ProductPage(page);
        cartPage = new CartPage(page);
        checkOutPage = new CheckOutPage(page);
        checkOutOverviewPage = new CheckOutOverviewPage(page);
        await page.goto(BASE_URL);
        await loginPage.Login(USERNAME, PASSWORD);
        await expect(page).toHaveURL(BASE_URL + "/inventory.html");
        await productPage.addFirstProductToCart();
        await productPage.clickCartLink();
        await expect(page).toHaveURL(BASE_URL + "/cart.html");
        await cartPage.clickCheckoutButton();
        await checkOutPage.fillCheckoutForm(checkoutData.firstName, checkoutData.lastName, checkoutData.postalCode);
        await checkOutPage.clickContinueButton();

       
    })

    test("Verify Checkout Overview Page Elements", async ({page}) => {
        await expect(page).toHaveURL(BASE_URL + "/checkout-step-two.html");
        const elements = await checkOutOverviewPage.getCheckOutOverviewPageElements();
        await expect(elements.pageInfo).toBeVisible();
        await expect(elements.cancelButton).toBeVisible();
        await expect(elements.finishButton).toBeVisible();
        await page.waitForTimeout(5000);
    })

    test("Validate Cancel Button Functionality", async ({page}) => {
        await checkOutOverviewPage.clickCancelButton();
        await expect(page).toHaveURL(BASE_URL + "/inventory.html");
    })

    test("Validate the item total calculation", async ({page}) => {
        const overviewProductDetails = await checkOutOverviewPage.getOverviewProductDetails();
        
        const calculatedItemTotal = overviewProductDetails.reduce((sum, product) => sum + product.price, 0);
        expect(parseFloat(calculatedItemTotal.toFixed(2))).toBeCloseTo(await checkOutOverviewPage.getItemTotal(),2);
        console.log("Calculated Item Total: " + calculatedItemTotal);
        console.log("Displayed Item Total: " + await checkOutOverviewPage.getItemTotal());
    })

    test("Validate final total calculation including tax", async ({page}) => {
        const itemTotal = await checkOutOverviewPage.getItemTotal();
        const tax = await checkOutOverviewPage.getTax();
        const expectedTotal = parseFloat((itemTotal + tax).toFixed(2));
        const displayedTotal = await checkOutOverviewPage.getTotal();
        expect(displayedTotal).toBeCloseTo(expectedTotal, 2);
        console.log("Calculated Total: " + expectedTotal);
        console.log("Displayed Total: " + displayedTotal);
    })

})