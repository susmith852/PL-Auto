import {Page} from '@playwright/test';
import {CheckoutLocators} from '../locators/CheckoutLocators';

export class CheckOutPage {
    constructor(private page: Page) {}

    async getCheckoutPageElements() {
        return {
            title: this.page.getByTestId(CheckoutLocators.checkoutTitle.name),
            continueButton: this.page.getByRole(CheckoutLocators.continueButton.role, {name : CheckoutLocators.continueButton.name}),
            cancelButton: this.page.getByRole(CheckoutLocators.cancelButton.role, {name : CheckoutLocators.cancelButton.name}),
        }     
    }

    async fillCheckoutForm(firstName: string, lastName: string, postalCode: string) {
        await this.page.getByRole(CheckoutLocators.firstNameInput.role, {name : CheckoutLocators.firstNameInput.name}).fill(firstName);
        await this.page.getByRole(CheckoutLocators.lastNameInput.role, {name : CheckoutLocators.lastNameInput.name}).fill(lastName);
        await this.page.getByRole(CheckoutLocators.postalCodeInput.role, {name : CheckoutLocators.postalCodeInput.name}).fill(postalCode);
    }

    async clickContinueButton() {
        await this.page.getByRole(CheckoutLocators.continueButton.role, {name : CheckoutLocators.continueButton.name}).click();
    }
    async clickCancelButton() {
        await this.page.getByRole(CheckoutLocators.cancelButton.role, {name : CheckoutLocators.cancelButton.name}).click();
    }

     async getErrorMessage() {
      return this.page.getByRole(CheckoutLocators.errorMessage.role).filter({ hasText: CheckoutLocators.errorMessage.hasText });
    }

}