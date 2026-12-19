import {ProductPageLocators} from "../locators/ProductPageLocators";
import { expect, Page } from "@playwright/test";

export class ProductPage {
    constructor(private page: Page) {}

    async clickSettingIcon() {
        await this.page.getByRole(ProductPageLocators.settingIcon.role,{name : ProductPageLocators.settingIcon.name}).click();
      }
    
      async clickLogoutButton() {
        await this.clickSettingIcon();
        await this.page.getByRole(ProductPageLocators.logoutButton.role,{name : ProductPageLocators.logoutButton.name}).click();
      }

      async clickAboutButton() {
        await this.clickSettingIcon();
        await this.page.getByRole(ProductPageLocators.aboutButton.role,{name : ProductPageLocators.aboutButton.name}).click();
      }

      async validateBookADemoLink() {
       await expect(this.page.getByRole(ProductPageLocators.bookADemo.role,{name : ProductPageLocators.bookADemo.name}).nth(0)).toBeVisible();
      }

      async validateAllProductsDisplayed() {
        const productNames = this.page.getByTestId(ProductPageLocators.productName.name);
        const productDescriptions = this.page.getByTestId(ProductPageLocators.productDescription.name);
        const productPrices = this.page.getByTestId(ProductPageLocators.productPrice.name);
        const addToCartButtons = this.page.getByRole(ProductPageLocators.addToCartButton.role, {name : ProductPageLocators.addToCartButton.name});

        //Ensure at least one product is displayed
        await expect(productNames).not.toHaveCount(0);

        //Get the total number of products displayed
        const productCount = await productNames.count();

        //validate all product details are displayed
        await expect(productDescriptions).toHaveCount(productCount);
        await expect(productPrices).toHaveCount(productCount);
        await expect(addToCartButtons).toHaveCount(productCount);
        
    }

     async addFirstProductToCart() {
        const firstAddToCartButton = this.page.getByRole(ProductPageLocators.addToCartButton.role, {name : ProductPageLocators.addToCartButton.name}).first();
        await firstAddToCartButton.click();
      }

    async addAllProductsToCart() {
        const addToCartButtons = this.page.getByRole(ProductPageLocators.addToCartButton.role, {name : ProductPageLocators.addToCartButton.name});
        const productCount = await addToCartButtons.count();
        while (await addToCartButtons.count() > 0) {
        await addToCartButtons.first().click();
    }
    }     

    async addSpecificProductToCart(productName: string[]) {
        const productNames = this.page.getByTestId(ProductPageLocators.productName.name);
        const count = await productNames.count();

        
       
        for (let i = 0; i < count; i++) {
            const product = productNames.nth(i);
            const name = await product.textContent();


            if (name && productName.includes(name.trim())) {
                const productCard = this.page.locator(ProductPageLocators.productCard).filter({hasText: name.trim()});
                const addToCartButton = productCard.getByRole(ProductPageLocators.addToCartButton.role, {name : ProductPageLocators.addToCartButton.name});
                
                if (await addToCartButton.count() > 0) {  
                await addToCartButton.click();
                //await this.page.waitForTimeout(5000); // Wait for 1 second to ensure the page is fully loaded
                }

                // Optional: Wait for a short duration to ensure the click is registered
            }
    }

   
    }
    
    async selectProductSortOption(option: string) {
      await this.page.getByRole(ProductPageLocators.productSortDropdown.role, {name : ProductPageLocators.productSortDropdown.name})
      .selectOption(option);
    }

    async getAllProductsNames(){
      return this.page.getByTestId(ProductPageLocators.productName.name).allTextContents();
    }

    async getAllProductsPrices(){
      const prices = await this.page.getByTestId(ProductPageLocators.productPrice.name).allTextContents();

      return prices.map(price => parseFloat(price.replace('$', '')));
    }
    
    async clickCartLink() {
      await this.page.getByRole(ProductPageLocators.cartLink.role, {name : ProductPageLocators.cartLink.name}).click();
    }

    async getFirstProductDetails(){

      const firstProductCard = this.page.locator(ProductPageLocators.productCard).first();
      const name = await firstProductCard.getByTestId(ProductPageLocators.productName.name).textContent();
      const description = await firstProductCard.getByTestId(ProductPageLocators.productDescription.name).textContent();
      const price = await firstProductCard.getByTestId(ProductPageLocators.productPrice.name).textContent();
      return {
        name : name?.trim() || '',
        description :description?.trim() || '',
        price: price ? parseFloat(price.replace('$', '')) : 0,
      }

    }

    async getAllProductsDetails() {
     
      const allNames = await this.page.getByTestId(ProductPageLocators.productName.name).allTextContents();
      const allDescriptions = await this.page.getByTestId(ProductPageLocators.productDescription.name).allTextContents();
      const allPrices = await this.page.getByTestId(ProductPageLocators.productPrice.name).allTextContents();

      const productsDetails = allNames.map((_, index) => ({
        name: allNames[index].trim(),
        description: allDescriptions[index].trim(),
        price: parseFloat(allPrices[index].replace('$', '')),
      })
      );

      return productsDetails;
      
  }

    async getSpecificProductDetails(productName: string) {

      const allNames = await this.page.getByTestId(ProductPageLocators.productName.name).allTextContents();
      const allDescriptions = await this.page.getByTestId(ProductPageLocators.productDescription.name).allTextContents();
      const allPrices = await this.page.getByTestId(ProductPageLocators.productPrice.name).allTextContents();

      const productsDetails = allNames.map((_, index) => ({
        name: allNames[index].trim(),
        description: allDescriptions[index].trim(),
        price: parseFloat(allPrices[index].replace('$', '')),
      })
      );

      return productsDetails.filter(product => productName.includes(product.name));
  }
}