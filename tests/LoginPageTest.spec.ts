import {test, expect} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';

let url = 'https://rahulshettyacademy.com/client/'
let email = 'chandik.venkat@gmail.com'
let password = 'Krishna@2026'
let incorrectPassword = 'Chandik@2026'

let loginPage: LoginPage

test.beforeEach(async ({page}) => {
    loginPage = new LoginPage(page)
    await loginPage.launchURL(url)
})

test('should login with valid credentials', async () => {
    await loginPage.loginIntoApplication(email, password)
    await expect(loginPage.homePageIdentifier).toBeVisible()
})

test('should show error with invalid credentials', async () => {
    await loginPage.loginIntoApplication(email, incorrectPassword)
    await expect(loginPage.errorMessage).toContainText('Incorrect email or password')
})