import {test, expect} from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { BASE_URL,USERNAME,PASSWORD } from "../utils/envConfig";

test("Login Test with Valid Credentials", async ({ page }) => {
    const loginPage = new LoginPage(page);
    await page.goto(BASE_URL);
    await loginPage.Login(USERNAME, PASSWORD);
    await expect(page).toHaveURL(BASE_URL + "/inventory.html");
})