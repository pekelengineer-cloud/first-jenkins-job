import { test, expect } from '@playwright/test';

test.describe('Test Group', () => {

    test.beforeEach(async ({page}) => {
       await page.goto("https://practice.cydeo.com/");
    });  

  test("Check method check radio button", async ({ page }) => {
   // let checkboxedLink=page.locator("text=Checkboxes");
    let checkboxedLink=page.getByText("Checkboxes");
    await checkboxedLink.click();
    await page.waitForTimeout(2000);

     let checkbox1= page.locator("//input[@id='box1']");
     await checkbox1.check();
     await page.waitForTimeout(2000);
  });

  test("Uncheck method radio button make unchecked", async ({page}) => {

    let checkboxesLink= page.getByText("Checkboxes");
    await checkboxesLink.click();
    await page.waitForTimeout(2000);

    let checkbox2= page.locator("#box2");
    await checkbox2.uncheck();
    await page.waitForTimeout(2000);
   
  });

    test("SelectOption method used for Dropdown", async ({page}) => {
        let dropdownLink= page.getByText("Dropdown");
        await dropdownLink.click();
        await page.waitForTimeout(2000);

        let simpledropdown= page.locator("//select[@id='dropdown']");
       // await simpledropdown.selectOption("1");
       //await simpledropdown.selectOption({label:"Option 1"});
       await simpledropdown.selectOption({index:1});
        await page.waitForTimeout(2000);
   
  });

});




