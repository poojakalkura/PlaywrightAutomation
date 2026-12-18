const base = require('@playwright/test');
const { APIUtils } = require('./APIUtils.js');
const { request } = require('@playwright/test');

exports.customtest = base.test.extend(
    {
        authenticatedPage: async ({ browser }, use) => {
            const context = await browser.newContext();
            const page = await context.newPage();
            const email = "anshika@gmail.com";
            await page.goto("https://rahulshettyacademy.com/client");
            await page.getByPlaceholder("email@example.com").fill(email);
            await page.getByPlaceholder("enter your passsword").fill("Iamking@000");
            await page.getByRole('button', { name: "Login" }).click();
            await page.waitForLoadState('networkidle');
            await use(page);
            // the code after use is considered as teardown
            await context.close();
        },


        createOrder: async ({ }, use) => {
            const apiContext = await request.newContext();
            const apiUtils = new APIUtils(apiContext, loginPayLoad);
            const response = await apiUtils.createOrder(orderPayLoad);
            await use(response);
            await apiContext.dispose();
        }
    }



)