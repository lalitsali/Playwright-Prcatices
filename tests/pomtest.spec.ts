import {test, expect} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import { CartPages } from '../pages/CartPages';
test('test', async ({page}) => {
        // login
        const login=new LoginPage(page)
        await login.gotoLoginPage();
        await login.login('admin', 'admin');
        await page.waitForTimeout(2000);

        // Home
        const home = new HomePage(page);
        await home.addProductToCart('Samsung galaxy s6');
        // await page.waitForTimeout(3000);
        await home.gotocart();

        //Cart
        const cart = new CartPages(page);
        // await page.waitForTimeout(2000)
        const result=await cart.checkProductInCart('Samsung galaxy s6');
        await expect(result).toBe(true)

});