import { test } from '../../src/fixture/TestFixture';

test('Google CAPTCHA - Data Driven', async ({ googlePage, iModule1TestData }) => {
    
    for (const testData of iModule1TestData.Module1TestData) {
        console.log(`🔍 Buscando: ${testData.searchKeyword}`);

        await googlePage.goToURL();
        await googlePage.searchKeyword(testData.searchKeyword);
        await googlePage.clickWhyDidThisHappen();
        await googlePage.validateErrorText(testData.expectedErrorText);

        console.log(`✅ Validado: ${testData.expectedErrorText}`);
    }
});