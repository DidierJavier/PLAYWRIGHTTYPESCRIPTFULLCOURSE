import fs from 'fs';
import path from 'path';
import { IModule1TestData } from '../interface/IModule1TestData.interface';

export async function loadTestData(): Promise<IModule1TestData> {
    const environment = `${process.env.TEST_EXECUTION_ENV}` || 'qa';
    const directoryPath = path.join(__dirname, `../../test-data/`, environment);

    const jsonData = { Module1TestData: [] } as IModule1TestData;

    fs.readdirSync(directoryPath).forEach(file => {
        if (path.extname(file) === '.json') {
            const filePath = path.join(directoryPath, file);
            const fileContent: IModule1TestData = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
            
            // Merge arrays instead of overwriting
            if (fileContent.Module1TestData) {
                jsonData.Module1TestData.push(...fileContent.Module1TestData);
            }
        }
    });

    return jsonData;
}