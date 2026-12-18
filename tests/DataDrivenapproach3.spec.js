const {test, expect}=require('@playwright/test');
const {POManager} = require("../PageObject/POManager");
const {customtest} = require ("../TestData/clientdatafixture.js");

 //via fixture

customtest('Client App login', async ({ page, testDataforOrder }) => {
   const poManager = new POManager(page);
      const products = page.locator(".card-body");
      const loginpage = poManager.getLoginPage();
      await loginpage.goToSite("https://rahulshettyacademy.com/loginpagePractise/");
      await loginpage.login(testDataforOrder.username,testDataforOrder.password);
      const dashboard = poManager.getDashboardPage();
      await dashboard.searchProductAndAddtoCart(testDataforOrder.product);
      await dashboard.navigateToCart();
      const cart = poManager.getCartPage();
      await cart.placeOrder(testDataforOrder.product);
});