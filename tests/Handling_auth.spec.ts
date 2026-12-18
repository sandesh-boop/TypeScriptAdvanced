
import { test, expect } from '@playwright/test';

test('launch websits with direct login and passowrds', async ({ page }) => {

    //https://practice.expandtesting.com/basic-auth?utm_source=chatgpt.com
    //https://the-internet.herokuapp.com/basic_auth?utm_source=chatgpt.com

    //https://username:password@the-internet.........com

    await page.goto("https://admin:admin@practice.expandtesting.com/basic-auth?utm_source=chatgpt.com");
});