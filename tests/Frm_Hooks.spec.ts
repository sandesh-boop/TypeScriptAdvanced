
import { test, expect } from '@playwright/test';

//Before Each TC only 1-2 1-3 1-4
//After Each TC only 1-5 2-5 3-5
//With before-After Each 1-2-5 1-3-5 1-4-5
//With before-After All 0-1-2-5 1-3-5 1-4-5-6

//0
test.beforeAll("Before all TCs", async ({ page }) => {

    console.log("0-Before all TCs");
}); 

//1
test.beforeEach("Pre-condition", async ({ page }) => {

    console.log("1-Pre-condition");
}); 

//2
test("Gmail login", async ({ page }) => {

    console.log("2-Gmail login");
});

//3
test("Compose mail", async ({ page }) => {
    
    console.log("3-Compose mail");
});

//4
test("Send mail", async ({ page }) => {
    
    console.log("4-Send mail");
});

//5
test.afterEach("Post-condition", async ({ page }) => {

    console.log("5-Post-condition");
});

//6
test.afterAll("After all TCs", async ({ page }) => {

    console.log("6-After all TCs");
}); 
