import { test, expect } from '@playwright/test';

test('Getting title of the page', async ({ page }) => {
  await page.goto('https://practice.cydeo.com/');
  await page.waitForTimeout(3000);

 let actualTitle = await page.title();
 console.log("Actual Title: " + actualTitle)
});

test('Getting the current url of the page', async ({ page }) => {
  await page.goto('https://practice.cydeo.com/');
  await page.waitForTimeout(3000);
 let actualURL= page.url();
 console.log("Actual URL: " + actualURL)

});

test('Set the Window size', async ({ page }) => {
  await page.goto('https://practice.cydeo.com/');
  await page.waitForTimeout(3000);
 // We setted already config file viewport size to 1850x1000
 // await page.setViewportSize({ width: 1850, height: 1080 });
 // await page.waitForTimeout(3000);
 

});