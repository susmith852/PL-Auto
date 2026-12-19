import {test, expect} from "@playwright/test";
import {CheckOutPage} from "../pages/CheckOutPage";
import {BASE_URL, USERNAME, PASSWORD} from "../utils/envConfig";
import {LoginPage} from "../pages/LoginPage";
import {ProductPage} from "../pages/ProductPage";
import {CartPage} from "../pages/CartPage";
import {checkoutData} from "../test-data/checkoutData";

test.describe("CheckOut Page Tests", () => {
    let loginPage: LoginPage;
    let productPage: ProductPage;
    let cartPage: CartPage;
    let checkOutPage: CheckOutPage; 

    test.beforeEach(async ({page}) => {
        loginPage = new LoginPage(page);
        productPage = new ProductPage(page);
        cartPage = new CartPage(page);
        checkOutPage = new CheckOutPage(page);
        await page.goto(BASE_URL);
        await loginPage.Login(USERNAME, PASSWORD);
        await expect(page).toHaveURL(BASE_URL + "/inventory.html");
        await productPage.addFirstProductToCart();
        await productPage.clickCartLink();
        await expect(page).toHaveURL(BASE_URL + "/cart.html");
       
    })

    test("Validate CheckOut page url and UI Elements", async ({page}) => {
        await cartPage.clickCheckoutButton();   
        await expect(page).toHaveURL(BASE_URL + "/checkout-step-one.html");
        const checkOutPageElements = await checkOutPage.getCheckoutPageElements();
        await expect(checkOutPageElements.title).toBeVisible();
        await expect(checkOutPageElements.continueButton).toBeVisible();
        await expect(checkOutPageElements.cancelButton).toBeVisible();
    })

    test('Validate cancel button functionality in checkout page', async ({page}) => {
        await cartPage.clickCheckoutButton();
        await expect(page).toHaveURL(BASE_URL + "/checkout-step-one.html");
        await checkOutPage.clickCancelButton();
        await expect(page).toHaveURL(BASE_URL + "/cart.html");
    })

    test('Validate continue button functionality in checkout page', async ({page}) => {
        await cartPage.clickCheckoutButton();
        await expect(page).toHaveURL(BASE_URL + "/checkout-step-one.html");
        await checkOutPage.fillCheckoutForm(checkoutData.firstName, checkoutData.lastName, checkoutData.postalCode);
        await checkOutPage.clickContinueButton();
        await expect(page).toHaveURL(BASE_URL + "/checkout-step-two.html");
    })

    test('Validate error message for empty fields in checkout page', async ({page}) => {
        await cartPage.clickCheckoutButton();
        await expect(page).toHaveURL(BASE_URL + "/checkout-step-one.html");
        await checkOutPage.clickContinueButton();
        const errorMessage = await checkOutPage.getErrorMessage();
        console.log(errorMessage);
        await expect(errorMessage).toBeVisible();
        console.log(await errorMessage.textContent());

    })
})