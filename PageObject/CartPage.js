const {expect} = require('@playwright/test');
class CartPage
{
    constructor(page)
    {
        this.page = page;
        this.expect = expect;
        this.item = page.locator("div li");
        this.checkOut = page.getByRole("button",{name :"Checkout"});
        this.country = page.getByPlaceholder("Select Country");
        this.placeOrderbutton = page.getByText("PLACE ORDER");
        this.confirmation = page.getByText("Thankyou for the order.");
    }

    async placeOrder(product)
    {
        await this.item.first().waitFor();
        await expect(this.page.getByText(product)).toBeVisible();
        await this.checkOut.click();       
        await this.country.pressSequentially("ind");      
        await this.page.getByRole("button",{name :"India"}).nth(1).click();
        await this.placeOrderbutton.click();      
        await expect(this.confirmation).toBeVisible();
    }
}
 module.exports = {CartPage};