// Import playwright module
import { test, expect } from '@playwright/test';

const searchKeywords = ['Playwright by Testers Talk', 'Cypress by Testers Talk', 'API Testing by Testers Talk']

for (const searchKeyword of searchKeywords) {

    /**
    * Author Testers Talk
    */
    test(`Parameterize Tests in Playwright ${searchKeyword}`, async ({ page }) => {
        // Go to URL
        await page.goto('https://www.google.com/');

        // Search with keywords
        await page.getByLabel('Buscar', { exact: true }).fill(searchKeyword);
        await page.getByLabel('Buscar', { exact: true }).press('Enter');

        //Validate captcha
        // Localiza el iframe por su título 
        const frameLocator = page.frameLocator('iframe[title="reCAPTCHA"]'); 
        // Dentro del iframe, localiza el elemento con el id recaptcha-anchor-label 
        const labelLocator = frameLocator.locator('#recaptcha-anchor-label'); 
        // Valida que el texto sea "I'm not a robot" 
        await expect(labelLocator).toHaveText("I'm not a robot");
    });
}