import * as XLSX from 'xlsx';

export class ExcelHelper {
  /**
   * Lee un archivo Excel y devuelve un array de objetos.
   * @param filePath Ruta absoluta o relativa al archivo .xlsx
   */
  static readExcelAsJson(filePath: string): Array<Record<string, any>> {
    try {
      // Lectura síncrona para compatibilidad con CommonJS y Playwright Discovery
      const workbook = XLSX.readFile(filePath);
      const sheetName = workbook.SheetNames[0]; // Tomamos la primera hoja
      const worksheet = workbook.Sheets[sheetName];

      // Convertimos a JSON (usa la primera fila como llaves del objeto)
      return XLSX.utils.sheet_to_json(worksheet);
    } catch (error) {
      console.error(`Error al leer el archivo Excel en ${filePath}:`, error);
      return [];
    }
  }
}