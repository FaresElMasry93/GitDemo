import { test, Browser, Page } from '@playwright/test'
import { firefox, chromium, webkit } from 'playwright'
import * as fs from 'fs';
import BTech_Login from '../Pages/BTech_Login';
import CMS_Login, { CMS_Login } from '../Pages/CMS_Login';

const URL = 'https://10.96.128.118/identity/login';



test('Login Test Positive', async () => {
    const rawData = fs.readFileSync('data.json');
    const testData = JSON.parse(rawData.toString());
    const { username_Positive, password_Positive } = testData;

    const browser: Browser = await firefox.launch({ headless: false });
    const page: Page = await browser.newPage();
    let CMS_Login = new CMS_Login(page);

    await page.goto(URL);
    await CMS_Login.login('felmasry@valu.com.eg', 'Fares@123!');
    // await CMS_Login.assertPageTitle;
    await page.screenshot({ path: 'screenshot.png' });


});
// test('Login Test Negative', async () => {
//     const rawData = fs.readFileSync('data.json');
//     const testData = JSON.parse(rawData.toString());
//     const { username_Negative, password_Negative } = testData;

//     const browser: Browser = await firefox.launch({ headless: false });
//     const page: Page = await browser.newPage();
//     let heroku_login = new Heroku_Login(page);

//     await page.goto(URL);
//     await heroku_login.login('TestNegative', 'TestNegative');
//     await heroku_login.assertPageTitleNegative;
//     await page.screenshot({ path: 'screenshot.png' });


// });