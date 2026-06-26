// Import playwright module
import { test, expect } from '@playwright/test';
import testData from '../../test-data/qa/testdata.json';

test.describe('Login Data Driven Tests using JSON file in playwright', () => {
  for (const data of testData) {
    test(`Login con usuario ${data.username}`, async ({ page }) => {
      // Ir a la URL
      await page.goto(process.env.ORANGE_URL!);

      // Completar login
      await page.fill('input[name="username"]', data.username);
      await page.fill('input[name="password"]', data.password);
      await page.click('button[type="submit"]');

      // Validar dashboard
      await expect(page).toHaveTitle(data.expectedTitle);
    });
  }
});