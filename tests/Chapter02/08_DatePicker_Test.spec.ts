// Import playwright module
import { test, expect } from '@playwright/test';

/**
 * Author Testers Talk
 */
test('Selecting date value in playwright', async ({ page }) => {
    // Go to URL
    await page.goto('https://jqueryui.com/datepicker/');

    // Hardcoded date
    const iframe = page.frameLocator('[class="demo-frame"]');
    //await iframe.locator('[id="datepicker"]').fill('26/03/2026');

    // Selecting dynamic date
    //await iframe.locator('[id="datepicker"]').click();
    //await iframe.locator('.ui-datepicker-today').click();

    // Selecting past date
    /*await iframe.locator('[id="datepicker"]').click();
    await iframe.locator('[title="Prev"]').click();
    await iframe.locator('text="22"').click();*/

    // Selecting future date
    await iframe.locator('[id="datepicker"]').click();
    await iframe.locator('[title="Next"]').click();
    await iframe.locator('text="22"').click();
});