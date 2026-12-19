import { LoginLocators } from "../locators/LoginLocators";
import { Page } from "@playwright/test";

export class LoginPage {
  /*   private page: Page;

    constructor(page: Page) {
        this.page = page;
    } */

        //ts approach
        constructor(private page: Page) {}

        async Login(username: string, password: string) {
            await this.page.getByRole(LoginLocators.userNameInput.role, { name: LoginLocators.userNameInput.name }).fill(username);
            await this.page.getByRole(LoginLocators.passwordInput.role, { name: LoginLocators.passwordInput.name }).fill(password);
            await this.page.getByRole(LoginLocators.loginButton.role, { name: LoginLocators.loginButton.name }).click();
        
}
}