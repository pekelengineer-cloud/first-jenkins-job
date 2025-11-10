import { test, expect } from '@playwright/test';

test.describe('Test Group', () => {

    test.beforeEach(async ({page}) => {
       await page.goto("https://practice.cydeo.com/");
       await expect(page).toHaveTitle(/Practice/);
       await expect (await page.title()).toBe("Practice");
    });  

  test("Verify checkboxes are checked", async ({ page }) => {
   await  page.getByText("Checkboxes").click();
   await page.waitForTimeout(3000);
   let firstCheckBox= page.locator("input#box1");
   let secondCheckBox= page.locator("input#box2");
    await firstCheckBox.check();
    await secondCheckBox.check();
    await  page.waitForTimeout(3000);

    await expect(firstCheckBox).toBeChecked();
    await expect(secondCheckBox).toBeChecked();
    await expect( await firstCheckBox.isChecked()).toBeTruthy
  });

  test("Verify Visible Test", async ({page}) => {
   await  page.getByText("Checkboxes").click();
   await page.waitForTimeout(3000);
   let firstCheckBox= page.locator("input#box1");
   let secondCheckBox= page.locator("input#box2");
   await firstCheckBox.uncheck();
   await secondCheckBox.uncheck();
   await  page.waitForTimeout(3000);

   await expect(firstCheckBox).not.toBeChecked();
    await expect(secondCheckBox).not.toBeChecked();
    await expect( await firstCheckBox.isChecked()).toBeFalsy;

  
   
  });

    test("Verify text of Header Element", async ({page}) => {
        let headerElement=page.locator("span.h1y");
        expect(headerElement).toHaveText("Test Automation Practice");
        await page.waitForTimeout(3000);

        let actualText=await headerElement.innerText(); //Return String value
        let expectedText="Test Automation Practice";
        expect(actualText).toBe(expectedText);
        expect (actualText).toEqual(expectedText);
       
   
  });

});




