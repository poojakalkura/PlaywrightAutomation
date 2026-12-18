const {test, expect}=require('@playwright/test');
const {POManager} = require("../PageObject/POManager");
 const dataset = JSON.parse(JSON.stringify(require("../TestData/ClientAppdata2.json"))); //multiple data set via json

for (const data of dataset) // this is required in case of multiple sets of data to run here 2 times it will run
{
test(`Client App login for ${data.product}`, {tag:['@DataDriven','@Regression']} ,async ({ page }) => {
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
}