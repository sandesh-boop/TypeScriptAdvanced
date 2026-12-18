
import { test, expect } from '@playwright/test';

//Execute TCs in grouping with terminal i.e npx playwright test -g@sanity / @regression
//Execute sequentially npx playwright test -g @sanity --workers=1 / / @regression --workers=1
//Execute both the grouping defined npx playwright test -g "@sanity @refression"

//1
test("Gmail login @sanity @regression", async ({ page }) => {

    console.log("1-Gmail login");
});

//2
test("Compose mail @sanity", async ({ page }) => {
    
    console.log("2-Compose mail");
});

//3
test("Send mail @sanity", async ({ page }) => {
    
    console.log("3-Send mail");
});

//4
test("Receive mail @sanity", async ({ page }) => {
    
    console.log("4-Receive mail");
});

//5
test("Reply to received mail @regression", async ({ page }) => {
    
    console.log("5-Reply to received mail");
});

//6
test("Resend mail @regression", async ({ page }) => {
    
    console.log("6-Resend mail");
});

//7
test("Receive resend mail @regression", async ({ page }) => {
    
    console.log("7-Receive resend mail");
});