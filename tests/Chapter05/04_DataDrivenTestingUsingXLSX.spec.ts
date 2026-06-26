import { test, expect } from '@playwright/test';
import * as path from 'path';
import { ExcelHelper } from '../../src/utils/ExcelHelper'; // Ajusta la ruta según tu carpeta

// 1. Definimos la ruta del Excel
const excelPath = path.join(__dirname, '../../test-data/qa/testdata.xlsx');

// 2. Cargamos los datos usando el Helper (Síncronamente)
const testData = ExcelHelper.readExcelAsJson(excelPath);

test.describe('Login Data Driven Tests usando ExcelHelper', () => {
  
  // Si testData está vacío, no se generarán tests y no habrá errores de ejecución
  for (const data of testData) {
    test(`Login con usuario ${data.username}`, async ({ page }) => {
      // Navegación
      await page.goto(process.env.ORANGE_URL!);

      // Interacción usando los datos del Excel
      await page.fill('input[name="username"]', String(data.username));
      await page.fill('input[name="password"]', String(data.password));
      await page.click('button[type="submit"]');

      // Validación
      await expect(page).toHaveTitle(String(data.expectedTitle));
    });
  }
});