import { test, expect } from '@playwright/test';

  
  test("Authentication by encoding the credentials base64 format", async ({ page }) => {

    let encodedCredentials= Buffer.from("admin:admin").toString('base64');

    await page.setExtraHTTPHeaders({
        'Authorization': `Basic ${encodedCredentials}`
    });

    await page.goto("https://the-internet.herokuapp.com/basic_auth");
    await page.waitForTimeout(3000);
    

  });