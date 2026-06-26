// Import playwright module
import { test, expect } from '@playwright/test';

// Write a test
test('Mouse actions in playwright', async ({ page }) => {
    // Go to URL
    await test.step('Ir a la url de orange', async () => {
        await page.goto('https://opensource-demo.orangehrmlive.com/');
    })

    // Completar login
    await test.step('Hacer login en Orange', async () => {
        await page.fill('input[name="username"]', 'Admin');
        await page.fill('input[name="password"]', 'admin123');

        //Left button click
        await page.locator('button[type="submit"]').click({ button: 'left' });
    })

    await page.getByRole('link', { name: 'PIM' }).click();


    // Middle button click
    await page.locator('.orangehrm-container').click({ button: 'middle' });

    await page.keyboard.press('PageDown');
    await page.keyboard.press('PageUp');

    // Bajar
    //await page.keyboard.press('PageDown');

    // Subir
    //await page.keyboard.press('PageUp');

    // Scroll más fino
    //await page.keyboard.press('ArrowDown');
    //await page.keyboard.press('ArrowUp');

    // Simular scroll hacia abajo (como rueda del mouse) 
    //await page.mouse.wheel(0, 500); 

    //Simular scroll hacia arriba 
    //await page.mouse.wheel(0, -500); 

    // Scroll más largo hacia abajo 
    await page.mouse.wheel(0, 1000);


    // Right button click
    //await page.getByRole('link', { name: 'Add Employee' }).click({ button: 'right' });

    // Mouse hover
    await page.getByText('Configuration').click();

    await page.locator('.oxd-table-header > div > div:nth-child(1) > div > label').click();

    // Double click
    await page.locator('.oxd-table-header > div > div:nth-child(1) > div > label').dblclick();
});