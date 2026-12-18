
import { test, expect } from '@playwright/test';

test('nested iframes', async ({ page }) => {
    
    await page.goto("https://automatewithbipin.com/");
    await page.locator('//div[@data-view="nested"]').click();

    await page.frameLocator('//iframe[@id="outerFrame"]').frameLocator('//iframe[@id="innerFrame"]').locator('//input[@id="innerInput"]').fill("ABCD0");
});