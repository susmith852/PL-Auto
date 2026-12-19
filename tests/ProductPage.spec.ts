import  {test, expect} from "@playwright/test";
import { ProductPage } from "../pages/ProductPage";
import { BASE_URL, USERNAME, PASSWORD } from "../utils/envConfig";
import { LoginPage } from "../pages/LoginPage";
import { productsToCart } from "../test-data/products";
import {ProductPageLocators} from "../locators/ProductPageLocators";

test.describe("Product Page Tests", () => {
  
    let productPage: ProductPage;
    let loginPage: LoginPage;
  
    test.beforeEach(async ({ page }) => {
     loginPage = new LoginPage(page);
     productPage = new ProductPage(page);
    await page.goto(BASE_URL);
    await loginPage.Login(USERNAME, PASSWORD);
    await expect(page).toHaveURL(BASE_URL + "/inventory.html");
  });
   
     test("Validate About Page and Navigation Back", async ({ page }) => {
    await productPage.clickAboutButton();
    await productPage.validateBookADemoLink();
    await page.goBack();
    await expect(page).toHaveURL(BASE_URL + "/inventory.html");
  }) 

  test("Validate Logout Functionality", async ({ page }) => {
    await productPage.clickLogoutButton();
    await expect(page).toHaveURL(BASE_URL);
  })

  test("Validate All Products Displayed", async ({ page }) => {
    await productPage.validateAllProductsDisplayed();
    await productPage.addFirstProductToCart();
    await productPage.addAllProductsToCart();
  })

    test("Validate Adding Specific Products to Cart", async ({ page }) => {
    
    await productPage.addSpecificProductToCart(productsToCart);
  });

  test("Verify Product Sorting - A to Z", async ({page}) => {

    await productPage.selectProductSortOption(ProductPageLocators.productSortOption.nameAZ);
    const actualNames = await productPage.getAllProductsNames();
    const sortedNames = [...actualNames].sort();
    expect(actualNames).toEqual(sortedNames);
  })

  test("Verify Product Sorting - Z to A", async ({page}) => {

    await productPage.selectProductSortOption(ProductPageLocators.productSortOption.nameZA);
    const actualNames = await productPage.getAllProductsNames();
    const sortedNames = [...actualNames].sort().reverse();
    expect(actualNames).toEqual(sortedNames);
  })

  test("Verify Product Sorting - Price Low to High", async ({page}) => {

    await productPage.selectProductSortOption(ProductPageLocators.productSortOption.priceLowHigh);
    const actualPrices = await productPage.getAllProductsPrices();
    const sortedPrices = [...actualPrices].sort((a, b) => a - b);
    expect(actualPrices).toEqual(sortedPrices);
   // await page.waitForTimeout(5000); // Wait for 5 seconds to observe the sorted prices
  })

  test("Verify Product Sorting - Price High to Low", async ({page}) => {

    await productPage.selectProductSortOption(ProductPageLocators.productSortOption.priceHighLow);
    const actualPrices = await productPage.getAllProductsPrices();
    const sortedPrices = [...actualPrices].sort((a, b) => b - a);
    expect(actualPrices).toEqual(sortedPrices);
    await page.waitForTimeout(5000); // Wait for 5 seconds to observe the sorted prices
  })


});



