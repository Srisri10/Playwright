import { test, expect } from '@playwright/test';
test('record testspace', async ({ page }) => {
  await page.goto('https://google.com');
});
// test('record test', async ({ page }) => {
//   await page.goto('https://www.google.com/search?q=swag+labs&oq=swag+labs&gs_lcrp=EgZjaHJvbWUyBggAEEUYOdIBCDQ2NzFqMGoyqAIAsAIB&sourceid=chrome&ie=UTF-8');
//   await page.getByRole('link', { name: 'Sauce Labs: Cross Browser' }).click();
//   await page.goto('https://www.saucedemo.com/');
//   await page.locator('[data-test="username"]').click();
//   await page.locator('[data-test="username"]').fill('standard_user');
//   await page.locator('[data-test="username"]').press('Tab');
//   await page.locator('[data-test="password"]').fill('secret_sauce');
//   await page.locator('[data-test="password"]').press('Enter');
//   await page.locator('[data-test="login-button"]').click();
//   await page.locator('[data-test="item-4-title-link"]').click();
//   await page.getByRole('button', { name: 'Open Menu' }).click();
//   await page.locator('[data-test="logout-sidebar-link"]').click();
// });