import { expect, Locator, Page } from "@playwright/test";

export class PlaylistPage {
    readonly page: Page;
    readonly errorMessage: Locator;

    constructor(page: Page) {
        this.page = page;

        // Elements
        this.errorMessage = page.getByText('This page appears when Google');
    }

    // Methods
    async validateErrorMessage() {
        await expect(this.errorMessage).toBeVisible();
        await expect(this.errorMessage).toContainText('This page appears when Google');
    }
}