//Alerts / Dialouge box
import test from '@playwright/test';


test('Clicking Ok in dialouge box', async ({ page }) => {
    await page.goto("https://automatewithbipin.com/");
    await page.locator('//div[@data-view="alerts"]').click();

    page.on("dialog",async (dialog)=>{
        console.log(dialog.message());
        dialog.accept();
    })

    await page.locator('//button[@id="alertBtn"]').click();
});

test('Clicking OK in dialouge box', async ({ page }) => {
    await page.goto("https://mail.rediff.com/cgi-bin/login.cgi");

    page.on("dialog", async (dialog)=>{
        console.log(dialog.message());
        await dialog.accept();   
    })

    await page.locator('//button[@name="proceed"]').click();
});