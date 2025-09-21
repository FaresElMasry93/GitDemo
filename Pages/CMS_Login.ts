
import { expect, type Locator, type Page } from '@playwright/test';



export class CMS_Login {

    readonly page: Page;
    // readonly loginButton :Locator;
    readonly pageTitle: RegExp;
    readonly pageTitleNegative: RegExp;
    private loginButton = 'button[type="submit"]';

    constructor(page: Page) {
        this.page = page;
        this.pageTitle = /Secure Area/;
        this.pageTitleNegative = /Your username is invalid!/;
    }


    async enterUsername(email: string): Promise<void> {
        await this.page.fill('#input-email', email);
    }




    async enterPassword(password: string): Promise<void> {
        await this.page.fill('#input-password', password);


    }



    async clickLoginButton(): Promise<void> {
        await this.page.click(this.loginButton);
    }



    async login(email: string, password: string): Promise<void> {
        await this.enterUsername(email);
        await this.enterPassword(password);
        await this.clickLoginButton();

    }



    // async assertPageTitle() {
    //     await expect(this.page).toHaveTitle(this.pageTitle);
    //     console.log('Page title assertion passed successfully.');
    // }
    
    // async assertPageTitleNegative() {
    //     await expect(this.page).toHaveTitle(this.pageTitle);
    //     console.log('Page title assertion passed successfully.');
    // }


}

export default CMS_Login;