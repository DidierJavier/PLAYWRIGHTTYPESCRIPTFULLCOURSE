// Import playwright module
import { test, expect } from '@playwright/test';

test.beforeAll(async () => {
    console.log('Running before all tests...');
});

test.beforeEach(async ({page}) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/');
    console.log('Running before each tests...');
});

test.afterEach(async () => {
    console.log('Running after each tests...');
})

test.afterAll(async () => {
    console.log('Running after all tests...');
})

test('Test 1', async ({ page }) => {
    console.log('Test 1 execution started...');

    // Completar login
    await test.step('Hacer login en Orange', async () => {
        await page.fill('input[name="username"]', 'Admin');
        await page.fill('input[name="password"]', 'admin123');
        await page.click('button[type="submit"]');
    })

    // Validar URL
    await test.step('Validar url dashboard', async () => {
        await expect(page).toHaveURL(/dashboard/);
    })

    // Validar elementos clave
    await test.step('Validar elementos después del login', async () => {
        await expect(page.getByText('Time at Work')).toBeVisible();
        await expect(page.getByText('My Actions')).toBeVisible();
        await expect(page.getByText('Quick Launch')).toBeVisible();
    })

    // Validar usuario logueado
    await test.step('Validar usuario logueado', async () => {
        await expect(page.getByRole('link', { name: 'Admin' })).toHaveText(/Admin/);
    })

    // Buscar usuario en el administrador de usuarios
    await test.step('Buscar usuario en el administrador de usuarios', async () => {
        await page.getByRole('link', { name: 'Admin' }).click();
        await page.getByRole('textbox').nth(1).click();
        await page.getByRole('textbox').nth(1).fill('Admin');
        await page.locator('.oxd-icon.bi-caret-down-fill.oxd-select-text--arrow').first().click();
        await page.getByRole('option', { name: 'Admin' }).click();
        await page.getByRole('button', { name: 'Search' }).click();
    })

    //Validar usuario en el administrador de usuarios
    await test.step('Validar usuario en el administrador de usuarios', async () => {
        await expect (page.getByText('(1) Record Found')).toHaveText('(1) Record Found');
        await expect (page.getByRole('cell', { name: 'Admin' }).first()).toHaveText('Admin');
        await expect (page.getByRole('cell', { name: 'Admin' }).nth(1)).toHaveText('Admin');
        await expect (page.getByText('Enabled')).toHaveText('Enabled');
    })
});

test('Test 2', async ({ page }) => {
    console.log('Test 2 execution started...');

    // Completar login
    await test.step('Hacer login en Orange', async () => {
        await page.fill('input[name="username"]', 'Admin');
        await page.fill('input[name="password"]', 'admin123');
        await page.click('button[type="submit"]');
    })

    // Validar URL
    await test.step('Validar url dashboard', async () => {
        await expect(page).toHaveURL(/dashboard/);
    })

    // Validar elementos clave
    await test.step('Validar elementos después del login', async () => {
        await expect(page.getByText('Time at Work')).toBeVisible();
        await expect(page.getByText('My Actions')).toBeVisible();
        await expect(page.getByText('Quick Launch')).toBeVisible();
    })

    // Validar usuario logueado
    await test.step('Validar usuario logueado', async () => {
        await expect(page.getByRole('link', { name: 'Admin' })).toHaveText(/Admin/);
    })

    // Buscar usuario en el administrador de usuarios
    await test.step('Buscar usuario en el administrador de usuarios', async () => {
        await page.getByRole('link', { name: 'Admin' }).click();
        await page.getByRole('textbox').nth(1).click();
        await page.getByRole('textbox').nth(1).fill('Admin');
        await page.locator('.oxd-icon.bi-caret-down-fill.oxd-select-text--arrow').first().click();
        await page.getByRole('option', { name: 'Admin' }).click();
        await page.getByRole('button', { name: 'Search' }).click();
    })

    //Validar usuario en el administrador de usuarios
    await test.step('Validar usuario en el administrador de usuarios', async () => {
        await expect (page.getByText('(1) Record Found')).toHaveText('(1) Record Found');
        await expect (page.getByRole('cell', { name: 'Admin' }).first()).toHaveText('Admin');
        await expect (page.getByRole('cell', { name: 'Admin' }).nth(1)).toHaveText('Admin');
        await expect (page.getByText('Enabled')).toHaveText('Enabled');
    })
});