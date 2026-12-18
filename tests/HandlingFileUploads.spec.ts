import test from '@playwright/test';

//Upload single file
test('upload file', async ({ page }) => {
    await page.goto("https://www.way2automation.com/way2auto_jquery/registration.php#load_box");

    await page.locator('//input[@type="file"]').setInputFiles("C:/Users/sandesh/Downloads/Open-Store_Enhancement.mp4");
});

//Upload multiple files
test('upload files', async ({ page }) => {
    await page.goto("https://www.w3schools.com/jsref/tryit.asp?filename=tryjsref_fileupload_multiple");

    await page.frameLocator('//iframe[@id="iframeResult"]').locator('//input[@id="myFile"]').setInputFiles(["C:/Users/sandesh/Videos/Screen Recordings/TimeoutWhileUpdating.mp4",
        "C:/Users/sandesh/Videos/Screen Recordings/CompleteTimeout.mp4"]);
});