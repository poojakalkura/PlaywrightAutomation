const {LoginPage} = require('./LoginPage');
const {DashboardPage} = require('./DashboardPage');
const {CartPage} = require('./CartPage');

class POManager
{
    constructor(page)
    {
        this.loginpage = new LoginPage(page);
        this.dashboard = new DashboardPage(page);
        this.cart = new CartPage(page);
    }

    getLoginPage()
    {
        return this.loginpage;
    }

    getDashboardPage()
    {
        return this.dashboard;
    }

    getCartPage()
    {
        return this.cart;
    }
}
 module.exports = {POManager};