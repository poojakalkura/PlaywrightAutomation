const {test, expect}=require('@playwright/test');
const { text } = require('node:stream/consumers');

test('Browswer Context playwright', async ({browser})=>
{
    
    const context= await browser.newContext();
    const page = await context.newPage();
    const userName = page.locator('#username');
    const signIn = page.locator('#signInBtn');
    const cardTitles = page.locator('.card-title a');
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy")
    await userName.fill("rahulshetty");
    await page.locator('#password').fill("Learning@830$3mK2");
    await signIn.click();
    console.log( await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText('Incorrect');
    await userName.fill("");
    await userName.fill("rahulshettyacademy");
    await signIn.click();
 //   console.log(await cardTitles.first().textContent());
 //  console.log(await cardTitles.last().textContent());
 //  console.log(await cardTitles.nth(1).textContent());
    const allTitels = await cardTitles.allTextContents();
    console.log(allTitels);


});

test('Page  Playwright test', async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/AutomationPractise/");
    console.log(await page.title());
    await expect(page).toHaveTitle("Practice Page")
});

test("Ui Basics",async ({page})=>
{
   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
   await page.locator('select.form-control').selectOption("consult");
   await page.locator(".radiotextsty").last().click;
   await page.locator("#okayBtn").click();
   await page.pause();

});

test("Child window handle", async ({browser})=>
{
   const context= await browser.newContext();
   const page = await context.newPage();
   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
   
   const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page.locator("[href*='documents-request']").click()
    ])
    const text = await newPage.locator(".red").textContent();
    console.log(text);
    const arrayText = text.split("@");
    const domain = arrayText[1].split(" ")[0];
    //console.log(domain);
    await page.locator("#username").fill(domain);
    await page.pause();
    console.log(await page.locator("#username").inputValue());
   



});

test('Client App login', async ({ page }) => {
   //js file- Login js, DashboardPage
   const email = "anshika@gmail.com";
   const productName = 'ZARA COAT 3';
   const products = page.locator(".card-body");
   await page.goto("https://rahulshettyacademy.com/client");
   await page.getByPlaceholder("email@example.com").fill(email);
   await page.getByPlaceholder("enter your passsword").fill("Iamking@000");
   await page.getByRole('button',{name:"Login"}).click();
   await page.waitForLoadState('networkidle');
   await page.locator(".card-body b").first().waitFor();
   
   await page.locator(".card-body").filter({hasText:"ZARA COAT 3"})
   .getByRole("button",{name:"Add to Cart"}).click();
 
   await page.getByRole("listitem").getByRole('button',{name:"Cart"}).click();
 
   //await page.pause();
   await page.locator("div li").first().waitFor();
   await expect(page.getByText("ZARA COAT 3")).toBeVisible();
 
   await page.getByRole("button",{name :"Checkout"}).click();
 
   await page.getByPlaceholder("Select Country").pressSequentially("ind");
 
   await page.getByRole("button",{name :"India"}).nth(1).click();
   await page.getByText("PLACE ORDER").click();
 
   await expect(page.getByText("Thankyou for the order.")).toBeVisible();
});