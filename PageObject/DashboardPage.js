class DashboardPage {
    constructor(page) {
        this.page = page;
        this.products = page.locator(".card-body");
        this.productsTitle = page.locator(".card-body b");
        this.cart = page.locator("[routerlink*='cart']");

    }

    async searchProductAndAddtoCart(productName) 
    {
        await this.page.waitForLoadState('networkidle');
        await this.products.first().waitFor();
     /*   const titles = await this.productsTitle.allTextContents();
        console.log(titles);
        //const products = page.locator(".card-body");
        const count = await this.products.count();
        console.log(count);
        for (let i = 1; i <= count; i++) {
            if (await this.products.nth(i).locator("b").textContent() === productName) {
                await this.products.nth(i).locator("text= Add To Cart").click();
                break;
            }
        } */
       await this.products.filter({hasText:productName})
   .getByRole("button",{name:"Add to Cart"}).click();
    }

    async navigateToCart()
    {
        await this.cart.click();
    }

}

module.exports={DashboardPage};