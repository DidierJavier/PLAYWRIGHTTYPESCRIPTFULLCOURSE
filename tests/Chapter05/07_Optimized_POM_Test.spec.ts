// Import playwright module
import { test } from '../../src/fixture/TestFixture'

/**
 * author Testers Talk
 */
test('Implementing fixture in Playwright', async ({ page, homePage, resultPage, playlistPage }) => {

    console.log(`Test execution started...`);

    // Create object of homepage
    await homePage.goToURL();
    await homePage.searchWithKeywords(`${process.env.SEARCH_KEYWORDS}`);
    await resultPage.clickOnPlaylist(`${process.env.SEARCH_KEYWORDS}`)
    await playlistPage.validateErrorMessage();

    console.log(`Test execution ended...`);
});