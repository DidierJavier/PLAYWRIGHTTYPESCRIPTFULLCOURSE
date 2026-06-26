import { test as base } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ResultPage } from '../pages/ResultPage';
import { PlaylistPage } from '../pages/PlaylistPage';
import { loadTestData } from '../utils/JsonHelper';
import { GooglePage } from '../pages/GooglePage';
import { IModule1TestData } from '../interface/IModule1TestData.interface';

export const test = base.extend<{
    saveLogs: void;
    homePage: HomePage;
    resultPage: ResultPage;
    playlistPage: PlaylistPage;
    googlePage: GooglePage;
    iModule1TestData: IModule1TestData;
}>({
    saveLogs: [async ({ }, use) => {
        console.log('Global before is running...');

        await use();

        console.log('Global afterEach is running...');
    },
    { auto: true }
    ],
    homePage: async ({page}, use) => {
        const homePage = new HomePage(page);
        await use(homePage);
    },
    resultPage: async ({page}, use) => {
        const resultPage = new ResultPage(page);
        await use(resultPage);
    },
    playlistPage: async ({page}, use) => {
        const playlistPage = new PlaylistPage(page);
        await use(playlistPage);
    },
    googlePage: async ({ page }, use) => {
        const googlePage = new GooglePage(page);
        await use(googlePage);
    },
    iModule1TestData: async ({}, use) => {
        const data = await loadTestData();
        await use(data);
    },
});

export { expect } from '@playwright/test';