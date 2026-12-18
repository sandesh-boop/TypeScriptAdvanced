import test from '@playwright/test';

test('Date class', async ({ page }) => {

   //object of date class
   const t1 = new Date();
   console.log(t1);

   //convert object into string
   const t2 = new Date().toISOString();
   console.log(t2);

   //To read/repalce the string clearly
   console.log(t2.replace(/[:.]/g,"_"));
   
})