import {Page} from "@playwright/test";
import {CheckOutOverviewLocators} from "../locators/CheckOutOverviewLocators";

export class CheckOutOverviewPage {
    constructor(private page: Page) {}
    async getCheckOutOverviewPageElements() {
        return {
            pageInfo : this.page.getByTestId(CheckOutOverviewLocators.pageInfo.name),
            cancelButton : this.page.getByRole(CheckOutOverviewLocators.cancelButton.role, {name : CheckOutOverviewLocators.cancelButton.name}),
            finishButton : this.page.getByRole(CheckOutOverviewLocators.finishButton.role, {name : CheckOutOverviewLocators.finishButton.name}),
           
        }
    }

    async getOverviewProductDetails() {
        const allNames = await this.page.getByTestId(CheckOutOverviewLocators.productName.name).allTextContents();
              const allDescriptions = await this.page.getByTestId(CheckOutOverviewLocators.productDescription.name).allTextContents();
              const allPrices = await this.page.getByTestId(CheckOutOverviewLocators.productPrice.name).allTextContents();
        
              const productsDetails = allNames.map((_, index) => ({
                name: allNames[index].trim(),
                description: allDescriptions[index].trim(),
                price: parseFloat(allPrices[index].replace('$', '')),
              })
              );
        
              return productsDetails;
    }

    async getItemTotal() {
        const itemTotalText = await this.page.getByTestId(CheckOutOverviewLocators.itemTotal.name).textContent(); 
        return parseFloat(itemTotalText?.replace('Item total: $', '') || '0');

    }

    async getTax() {
        const taxText = await this.page.getByTestId(CheckOutOverviewLocators.tax.name).textContent(); 
        return parseFloat(taxText?.replace('Tax: $', '') || '0');
    }   

    async getTotal() {
        const totalText = await this.page.getByTestId(CheckOutOverviewLocators.total.name).textContent(); 
        return parseFloat(totalText?.replace('Total: $', '') || '0');
    }

    async clickCancelButton() { 
        await this.page.getByRole(CheckOutOverviewLocators.cancelButton.role, {name : CheckOutOverviewLocators.cancelButton.name}).click();
    }

    async clickFinishButton() {
        await this.page.getByRole(CheckOutOverviewLocators.finishButton.role, {name : CheckOutOverviewLocators.finishButton.name}).click();
    }

}