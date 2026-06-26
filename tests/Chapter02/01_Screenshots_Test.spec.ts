// Import playwright module
import { test, expect } from '@playwright/test';

test('Capture screenshots in playright', async ({ page }) => {
    // Ir al login
    await test.step('Ir a la url de orange', async () => {
        await page.goto('https://opensource-demo.orangehrmlive.com/');

        // Completar login
        await test.step('Hacer login en Orange', async () => {
            await page.fill('input[name="username"]', 'Admin');
            await page.fill('input[name="password"]', 'admin123');
            await page.click('button[type="submit"]');
        })

        // Element screenshot
        await page.locator('.oxd-brand').screenshot({ path: './screenshots/ElementScreenshot.png' });

        // Page screenshot
        await page.screenshot({ path: './screenshots/PageScreenshot.png' });

        // Full page screenshot
        await page.screenshot({ path: './screenshots/FullPageScreenshot.png', fullPage: true });
    })
});