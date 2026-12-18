import test, { expect } from "@playwright/test";

test("download file and its validations",async ({page})=>{

    //Applicable for this Test only and required when download may take long time to download.
    //test.setTimeout(60000);

    await page.goto("https://the-internet.herokuapp.com/download");

    //to click on download
    await page.locator('//a[text()="sample.pdf"]').click();

    //Wait for the download event
    const downloadObj = await page.waitForEvent("download");

    //Validate whether the file downloaded successfully
    expect(await downloadObj.failure()).toBeNull();

})