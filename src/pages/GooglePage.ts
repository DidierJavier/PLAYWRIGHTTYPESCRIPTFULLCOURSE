import { Page, expect } from '@playwright/test';

export class GooglePage {
    constructor(private page: Page) {}

    async goToURL() {
        await this.page.goto(`${process.env.GOOGLE_URL}`);
    }

    async searchKeyword(keyword: string) {
        await this.page.locator('#APjFqb').fill(keyword);
        await this.page.keyboard.press('Enter');
    }

    async clickWhyDidThisHappen() {
        await this.page.getByRole('link', { name: 'Why did this happen?' }).click();
    }

    async validateErrorText(expectedText: string) {
        await expect(this.page.getByText(expectedText, { exact: false })).toBeVisible();
    }
}