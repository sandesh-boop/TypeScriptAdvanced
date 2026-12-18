
import { test, expect } from '@playwright/test';

//to execute instead of grouing use describe block  npx playwright test -g"describe block"
test.describe("describe block", ()=>{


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

    
});