const {test, expect}=require('@playwright/test');
const {POManager} = require("../PageObject/POManager");

test('Client App login', async ({ page }) => {
   //js file- Login js, DashboardPage
   const userName = "anshika@gmail.com";
   const passsword = "Learning@830$3mK2"
   const productName = 'ZARA COAT 3';
   const poManager = new POManager(page);
   const products = page.locator(".card-body");
   const loginpage = poManager.getLoginPage();
   await loginpage.goTo("https://rahulshettyacademy.com/loginpagePractise/");
   await loginpage.login(userName,passsword);
   const dashboard = poManager.getDashboardPage();
   await dashboard.searchProductAndAddtoCart(productName);
   await dashboard.navigateToCart();
   const cart = poManager.getCartPage();

 
   //await page.pause();
   await page.locator("div li").first().waitFor();
   await expect(page.getByText("ZARA COAT 3")).toBeVisible();
 
   await page.getByRole("button",{name :"Checkout"}).click();
 
   await page.getByPlaceholder("Select Country").pressSequentially("ind");
 
   await page.getByRole("button",{name :"India"}).nth(1).click();
   await page.getByText("PLACE ORDER").click();
 
   await expect(page.getByText("Thankyou for the order.")).toBeVisible();
});