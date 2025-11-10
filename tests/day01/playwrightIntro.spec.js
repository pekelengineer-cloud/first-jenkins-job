//const {test} = require('@playwright/test');
import {test} from '@playwright/test';

test("simple Google test",async({page}) =>{
    //test code
       await page.goto("https://www.google.com");
       await page.waitForTimeout(3000);// waiting 3 seconds manually
});