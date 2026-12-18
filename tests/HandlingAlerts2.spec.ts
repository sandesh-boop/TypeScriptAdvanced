import test from "@playwright/test";

test('Handling OK / CANCEL / Entering text in dialouge box', async ({ page }) => {
    await page.goto("https://automatewithbipin.com/");
    await page.locator('//div[@data-view="alerts"]').click();

    page.on("dialog",async (dialog)=>{

        await page.waitForTimeout(2000);
        console.log(dialog.message());

        dialog.accept("ABC");   
    })

    await page.locator('//button[@id="promptBtn"]').click();

});