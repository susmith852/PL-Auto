import { test, expect } from "@playwright/test";
import { ProductPage } from "../pages/ProductPage";
import { BASE_URL, USERNAME, PASSWORD } from "../utils/envConfig";
import { LoginPage } from "../pages/LoginPage";
import { CartPage } from "../pages/CartPage";
import { productsToCart } from "../test-data/products";

test.describe("Cart Page Tests", () => {
  let productPage: ProductPage;
  let loginPage: LoginPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productPage = new ProductPage(page);
    cartPage = new CartPage(page);
    await page.goto(BASE_URL);
    await loginPage.Login(USERNAME, PASSWORD);
    await expect(page).toHaveURL(BASE_URL + "/inventory.html");
  });

  test("Validate Cart page url and UI Elements", async ({ page }) => {
    await productPage.addFirstProductToCart();
    await productPage.clickCartLink();
    await expect(page).toHaveURL(BASE_URL + "/cart.html");
    const cartPageElements = await cartPage.getCartPageElements();
    await expect(cartPageElements.title).toBeVisible();
    await expect(cartPageElements.continueShoppingButton).toBeVisible();
    await expect(cartPageElements.checkoutButton).toBeVisible();
    await page.waitForTimeout(2000);
  });

  test("Validate first product details in cart page", async ({ page }) => {
    await productPage.addFirstProductToCart();

    const firstProductDetails = await productPage.getFirstProductDetails();
    await productPage.clickCartLink();
    const cartProductsDetails = await cartPage.getCartProducts();
    const firstCartProductDetails = cartProductsDetails[0];
    expect(firstCartProductDetails).toEqual(firstProductDetails);
    /* expect(firstCartProductDetails.name).toBe(firstProductDetails.name);
    expect(firstCartProductDetails.description).toBe(firstProductDetails.description);
    expect(firstCartProductDetails.price).toBe(firstProductDetails.price); */
  });

  test("Validate remove product from cart functionality", async ({
    page,
  }) => {

    await productPage.addAllProductsToCart();
    const allProductsDeatils = await productPage.getAllProductsDetails();
    await productPage.clickCartLink();
    let cartProductsDetails = await cartPage.getCartProducts();
    expect(cartProductsDetails).toEqual(allProductsDeatils);

    while (cartProductsDetails.length > 0) {
      const expectedLength = cartProductsDetails.length - 1;
      await cartPage.removeProductFromCart(cartProductsDetails[0].name);

      await expect
        .poll(async () => (await cartPage.getCartProducts()).length)
        .toBe(expectedLength);

      cartProductsDetails = await cartPage.getCartProducts();
      await page.waitForTimeout(2000);
    }
  });

  test("Validate all products added to cart", async ({ page }) => {
    await productPage.addAllProductsToCart();
    const allProductsDetails = await productPage.getAllProductsDetails();
    await productPage.clickCartLink();
    const cartProductsDetails = await cartPage.getCartProducts();
    expect(cartProductsDetails).toEqual(allProductsDetails);
    console.log("All Products Details: ", allProductsDetails);
    console.log("Cart Products Details: ", cartProductsDetails);
    await page.waitForTimeout(5000);
  });

  test("Validate specific products added to cart", async ({ page }) => {
    await productPage.addSpecificProductToCart(productsToCart);
    const allProductsDetails = await productPage.getAllProductsDetails();
    const specificProductDetails = allProductsDetails.filter((product) =>
      productsToCart.includes(product.name),
    );
    await productPage.clickCartLink();
    const cartProductsDetails = await cartPage.getCartProducts();
    expect(cartProductsDetails).toEqual(specificProductDetails);
    console.log("Specific Products Details: ", specificProductDetails);
    console.log("Cart Products Details: ", cartProductsDetails);
    await page.waitForTimeout(5000);
  });


  
});
