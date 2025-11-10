import { test, expect } from '@playwright/test';

test('Getting title of the page', async ({ page }) => {
  await page.goto('https://www.google.com/');
  await page.waitForTimeout(3000);
  let searchBox =page.locator("textarea#APjFqb.gLFyf[jsname='yZiJbe']"); //value should be single quotes
  searchBox.fill("CYDEO");
  await page.waitForTimeout(3000);
    await searchBox.press('Enter');
    await page.waitForTimeout(3000);

});