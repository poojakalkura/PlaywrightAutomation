const {test, expect}=require('@playwright/test');
const {POManager} = require("../PageObject/POManager");
 const data = JSON.parse(JSON.stringify(require("../TestData/ClientAppdata.json"))); //single data set

test('@Web Client App login', async ({ page }) => {
   //js file- Login js, DashboardPage
   const poManager = new POManager(page);
   const products = page.locator(".card-body");
   const loginpage = poManager.getLoginPage();
   await loginpage.goToSite("https://rahulshettyacademy.com/loginpagePractise/");
   await loginpage.login(data.username,data.password);
   const dashboard = poManager.getDashboardPage();
   await dashboard.searchProductAndAddtoCart(data.product);
   await dashboard.navigateToCart();
   const cart = poManager.getCartPage();
   await cart.placeOrder(data.product);
});