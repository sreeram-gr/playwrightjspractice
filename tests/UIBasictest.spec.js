const {test, expect} = require('@playwright/test');

test('Browser context test', async ({browser}) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://www.rahulshettyacademy.com/loginpagePractise/');
    console.log(await page.title());
});

test.only('page test', async ({page}) => {
    await page.goto('https://www.google.com/');
    console.log(await page.title());
    await expect(page).toHaveTitle("Google");
});