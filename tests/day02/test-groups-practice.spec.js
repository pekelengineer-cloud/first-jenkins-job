import { test } from '@playwright/test';

test.describe("Practice.cydeo", () => { 
  test.beforeEach(async ({ page }) => {
    await page.goto('https://practice.cydeo.com/');
  });

  test.afterEach(async ({ page }) => {
    await page.waitForTimeout(3000);
  });

  test('Title of Cydeo Page', async ({ page }) => {
    console.log(await page.title());
  });

  test('Url of Cydeo Page', async ({ page }) => {
    console.log(await page.url());
  });
});
