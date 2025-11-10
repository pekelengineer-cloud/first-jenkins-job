import { test, expect } from '@playwright/test';

test.describe('Test Group', () => {
    let elements;

    test.beforeEach(async ({page}) => {
       await page.goto("https://practice.cydeo.com/");
       elements= await page.locator("//ul[@class='list-group']/li/a").all();
    });  

  test("Verify that there are exactly 50 link elements with the <ul>tag", async ({ page }) => {


       await expect(elements.length).toBe(50);
  });

  test("Verify that there are exactly 50 link elements with the <ul>tag is visible & clickable", async ({page}) => {
       for (let e of elements){
        await expect(e).toBeVisible();
        await expect(e).toBeEnabled();
       }
  
   
  });

    test("Verify that there are exactly 50 link elements with the <ul>tag has a href attribute", async ({page}) => {
         for (let e of elements){
             await expect(e).toHaveAttribute("href");
             console.log( await e.getAttribute("href"));
         }
          
   
  });

});




