// Import playwright module
import { test, expect } from '@playwright/test';

/**
 * Author Testers Talk
 */
test('Handling Dropdown list in playwright', async ({ page }) => {
    // Go to URL and Login
    await page.goto('https://the-internet.herokuapp.com/dropdown');

    // Select dropdown using value
    await page.locator('#dropdown').selectOption('1'); 

    // Select dropdown using visible text
    await page.locator('#dropdown').selectOption('Option 2');

    // Validate all the options
    expect(await page.locator('#dropdown option').allTextContents())
    .toEqual(['Please select an option', 'Option 1', 'Option 2']);
}); 