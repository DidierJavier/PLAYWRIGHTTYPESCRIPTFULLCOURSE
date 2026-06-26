import { test, expect } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';

function readCSV(filePath: string): Array<Record<string, string>> {
  const data = fs.readFileSync(filePath, 'utf8');
  const lines = data.trim().split('\n');
  const headers = lines[0].split(',').map(h => h.trim());

  return lines.slice(1).map(line => {
    const values = line.split(',').map(v => v.trim());
    return headers.reduce((obj, header, i) => {
      obj[header] = values[i];
      return obj;
    }, {} as Record<string, string>);
  });
}

const csvPath = path.join(__dirname, '../../test-data/qa/testdata.csv');
const testData = readCSV(csvPath);

test.describe('Login Data Driven Tests using CSV file in Playwright', () => {
  for (const data of testData) {
    test(`Login con usuario ${data.username}`, async ({ page }) => {
      await page.goto(process.env.ORANGE_URL!);

      await page.fill('input[name="username"]', data.username);
      await page.fill('input[name="password"]', data.password);
      await page.click('button[type="submit"]');

      // Aquí ya no será undefined
      await expect(page).toHaveTitle(data.expectedTitle);
    });
  }
});