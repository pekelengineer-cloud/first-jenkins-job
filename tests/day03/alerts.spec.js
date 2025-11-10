import { test, expect } from '@playwright/test';

test.describe('Test Alerts', () => {

    test.beforeEach(async ({page}) => {
       await page.goto("https://practice.cydeo.com/javascript_alerts");
    });  

  test("Regular Alert", async ({ page }) => {

       page.on("dialog",async (alert) =>{
        console.log("Alert message text: "+ alert.message());
         await page.waitForTimeout(3000)
        await alert.accept();
       })
    
    let clickForJsAlertButton= page.locator("//button[@onclick='jsAlert()']");
    await clickForJsAlertButton.click();
    await page.waitForTimeout(2000)
  });

  test("Confirmation Alert", async ({page}) => {
      page.on("dialog", async (alert) => {
    console.log("Alert message text: "+ alert.message());
        await page.waitForTimeout(3000)
        await alert.accept();
       let clickForJsAlertConfirmButton= page.locator("//button[contains(text(),'JS Confirm')]");
       await clickForJsAlertConfirmButton.click();

      })
  
   
  });

    test("Prompt Alert", async ({page}) => {

        page.on("dialog", async (alert) => {
             console.log("Alert message text: "+ alert.message());
            await page.waitForTimeout(3000)
           // await alert.dismiss();
            await alert.accept("Hello from CYDEO");
            
           })
        
    let clikckforJSAlertPromptButton= page.locator("//button[@onclick='jsPrompt()']");
     await clikckforJSAlertPromptButton.click();
  });

});




