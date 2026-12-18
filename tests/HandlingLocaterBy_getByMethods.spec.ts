import test from "@playwright/test";

test('all get by operations in playwright', async ({ page }) => {
    await page.goto("https://automatewithbipin.com/");

    const a = await page.getByAltText("Profile photo").isVisible();
    console.log(a);

    await page.getByPlaceholder("Enter your full name").fill("Sandy");

    await page.getByLabel("Email address").fill("abc@gmail.com");
    const text = await page.getByLabel("Email address").inputValue();
    console.log(text);
    
    await page.getByTitle("Read our privacy policy").click();

    const get = await page.getByTestId("password-strength").textContent();
    console.log(get);
    
    const t = await page.getByText("Your details are never shared with sellers").textContent();
    const word = t?.split(" ")[2];
    console.log(word);

    await page.getByRole("button",{name:"Create account"}).click();
    
});