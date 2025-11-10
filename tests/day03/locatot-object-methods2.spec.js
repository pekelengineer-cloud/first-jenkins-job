import { test, expect } from '@playwright/test';

test.describe('Test Group', () => {

    test.beforeEach(async ({page}) => {
       await page.goto("https://practice.cydeo.com/");
    });  

  test("InnerText()=> retrives the visibles text", async ({ page }) => {

    let headerElement =page.locator("//h1/span[@class='h1y']");
    let actualText= await headerElement.innerText();
    console.log(actualText);

  });

  test("InputValue()=> only works with<input>,<textarea>,<select>", async ({page}) => {

   let inputLink =page.getByText("Inputs");
   await inputLink.click();
   await page.waitForTimeout(2000);
   let inputBox= page.locator("//input[@type='number']");
   await inputBox.fill("12345");
   await page.waitForTimeout(2000);

    let actualInput =await inputBox.inputValue();
    console.log(actualInput);
   
  });

    test("getAttributes()=> retrieved attributes values", async ({page}) => {
        let abTestingLink=page.locator("text='A/B Testing'");
       let hrefLink= abTestingLink.getAttribute("href");
        await page.waitForTimeout(2000);
        console.log(hrefLink);
       
  });

});




