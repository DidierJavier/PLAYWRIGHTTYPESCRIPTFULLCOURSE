import { test, expect } from '@playwright/test';

test('test 1', async ({ page }) => {
  await test.step('Navegating to URL', async () => {
    await page.goto('http://qa.hibot.us/');
  })
  await test.step('Enter username and password', async () => {
    await page.getByRole('textbox', { name: 'Type your e-mail' }).click();
    await page.getByRole('textbox', { name: 'Type your e-mail' }).fill('email@mail.com');
    await page.getByRole('textbox', { name: 'Type your password' }).click();
    await page.getByRole('textbox', { name: 'Type your password' }).fill('password');
  })
  await test.step('Click on sign in', async () => {
    await page.getByRole('button', { name: 'Login' }).click();
  })
  await test.step('Validate error message', async () => {
    await expect(page.locator('#error-message')).toContainText('Wrong email and/or password');
  })
});

test('Test 2', async ({ }) => {
   expect(true).toBe(false);
});

test('Test 3', async ({ }) => {
    expect(true).toBe(false);
});