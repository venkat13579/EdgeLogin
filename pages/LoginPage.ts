import {Locator, Page} from '@playwright/test';

export class LoginPage {

    page: Page
    username: Locator
    password: Locator
    loginBtn: Locator
    errorMessage: Locator
    homePageIdentifier: Locator

    constructor(page: Page) {
        this.page = page
        this.username = this.page.locator('input[type="email"]')
        this.password = this.page.locator('input[type="password"]')
        this.loginBtn = this.page.locator("#login")
        this.errorMessage = this.page.locator("#toast-container")
        this.homePageIdentifier = this.page.locator("[routerlink=\"/dashboard\"]")
    }

    async launchURL(url: string){
        await this.page.goto(url)
        await this.page.waitForLoadState('networkidle')
    }

    async loginIntoApplication(username: string, password: string){
        await this.username.waitFor({state: 'visible'})
        await this.username.fill(username)
        await this.password.waitFor({state: 'visible'})
        await this.password.fill(password)
        await this.loginBtn.waitFor({state: 'visible'})
        await this.loginBtn.click()
    }

    async invalidLogin(username: string, incorrectPassword: string){
        await this.username.waitFor({state: 'visible'})
        await this.username.fill(username)
        await this.password.waitFor({state: 'visible'})
        await this.password.fill(incorrectPassword)
        await this.loginBtn.waitFor({state: 'visible'})
        await this.loginBtn.click()
    }
}