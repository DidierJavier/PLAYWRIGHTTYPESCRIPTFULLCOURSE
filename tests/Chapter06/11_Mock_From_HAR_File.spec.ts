// Import playwright module
import { test, expect } from '@playwright/test';

test('Mock API from HAR file in playwright', async ({ page }) => {

    await page.routeFromHAR('./har/fruits.har', {
        url: '**/api/v1/fruits',
        update: true
    });

    await page.goto('https://demo.playwright.dev/api-mocking/');

    await expect(page.getByText('Strawberry')).toBeVisible();
    await expect(page.getByText('playwright typescript by testers talk')).toBeVisible();
    await expect(page.getByText('playwright javascript by testers talk')).toBeVisible();
    await expect(page.getByText('cypress by testers talk')).toBeVisible();
    await expect(page.getByText('api testing by testers talk')).toBeVisible();
});