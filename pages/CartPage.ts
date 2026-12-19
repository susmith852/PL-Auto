import { Page } from "@playwright/test";
import {CartPageLocators} from "../locators/CartPageLocators";


export class CartPage {
    constructor(private page: Page) {}

    async clickContinueShoppingButton() {
        await this.page.getByRole(CartPageLocators.continueShoppingButton.role, {name : CartPageLocators.continueShoppingButton.name}).click();
    }

    async getCartPageElements() {
      return {
        title:  this.page.getByText(CartPageLocators.cartTitle),
        continueShoppingButton: this.page.getByRole(CartPageLocators.continueShoppingButton.role, { name: CartPageLocators.continueShoppingButton.name }),
        checkoutButton: this.page.getByRole(CartPageLocators.checkoutButton.role, { name: CartPageLocators.checkoutButton.name }),
      }
    }
    async getCartProducts() {
            const allNames = await this.page.getByTestId(CartPageLocators.productName.name).allTextContents();
              const allDescriptions = await this.page.getByTestId(CartPageLocators.productDescription.name).allTextContents();
              const allPrices = await this.page.getByTestId(CartPageLocators.productPrice.name).allTextContents();
        
              const cartProductsDetails = allNames.map((_, index) => ({
                name: allNames[index].trim(),
                description: allDescriptions[index].trim(),
                price: parseFloat(allPrices[index].replace('$', '')),
              })
              );
        
              return cartProductsDetails;
              
    }

    async removeProductFromCart(productName: string) {
        const productCard = this.page.getByTestId(CartPageLocators.productCard.name).filter({hasText: productName});
        const removeButton = productCard.getByRole(CartPageLocators.removeButton.role, {name : CartPageLocators.removeButton.name});
        await removeButton.click();
        
    }

    async clickCheckoutButton() {
      await this.page.getByRole(CartPageLocators.checkoutButton.role, {name : CartPageLocators.checkoutButton.name}).click();
    }

   
}