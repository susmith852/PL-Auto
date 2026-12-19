import { Page } from "@playwright/test";
import { FinalPageLocators } from "../locators/FinalPageLocators";



export class FinalPage {
    constructor (private page : Page){}

    async getFinalPageElements (){
        return {
            pageInfo : this.page.getByTestId(FinalPageLocators.pageInfo.name),
            successMsg : this.page.getByTestId(FinalPageLocators.successMsg.name),
            backBtn : this.page.getByRole(FinalPageLocators.backBtn.role, {name :FinalPageLocators.backBtn.name})
        }
    }

    async getSuccessMessageText(){
         const text = this.page.getByTestId(FinalPageLocators.successMsg.name).textContent();
         return text;
    }

    async clickOnBackToButton(){
        await this.page.getByRole(FinalPageLocators.backBtn.role, {name :FinalPageLocators.backBtn.name}).click();
    }
}