import {test, expect} from '@playwright/test';


test('testing mouse scroll in a for loop : ', async({page}) =>{
    await page.goto('http://amazon.co.in');
    const continueShoppingBtn = page.getByRole('button',{name:'Continue shopping'});
    await expect(continueShoppingBtn).toBeVisible();
    await continueShoppingBtn.click();
    await page.mouse.move(400, 400);
    await page.mouse.wheel(0, 1000); 
    await page.pause();
});