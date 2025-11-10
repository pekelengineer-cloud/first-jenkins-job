import {test} from '@playwright/test';

test("Simple AmazonPage test",async({page}) =>{
    //test code
    await page.goto("https://www.amazon.com");
     await page.waitForTimeout(3000);// waiting 3 seconds manually
});