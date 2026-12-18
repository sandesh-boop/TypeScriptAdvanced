import { test, expect } from '@playwright/test';

test('Simple iframe', async ({ page }) => {
    await page.goto("https://automatewithbipin.com/");
    
    await page.locator("//div[text()='iFrame']").click();
    //await page.getByText("iFrame").nth(0).click();

    await page.frameLocator('//iframe[@id="simpleFrame"]').locator('//button[@id="frameButton"]').click();
});

test('form iframe', async ({ page }) => {
    await page.goto("https://automatewithbipin.com/");
    
    await page.locator("//div[text()='iFrame']").click();

    await page.frameLocator('//iframe[@id="formFrame"]').locator('//input[@id="frameName"]').fill("ABCD");
});