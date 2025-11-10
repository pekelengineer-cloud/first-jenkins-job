import { test, expect } from '@playwright/test';

test.describe('Iframe User Story', () => {

    test.beforeEach(async ({page}) => {
       await page.goto("https://practice.cydeo.com/iframe");

       let myFrame= page.frameLocator("//iframe[@id='mce_0_ifr']");
       let textArea= myFrame.locator("#tinymce");
       await textArea.fill("Hello from CYDEO");
       await page.waitForTimeout(3000)
       await textArea.clear();
       //await textArea.press("Control+A", "delete");
         await page.waitForTimeout(3000);
    });  

  test("test1", async ({ page }) => {

  });

 

});
