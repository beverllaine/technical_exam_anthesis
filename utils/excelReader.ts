import * as XLSX from 'xlsx';
import path from 'path';

export type columnInExcel ={
    username: string;
    password: string;
    login_run: string;
    purchase_run: string;
};

export function readExcel(filePath: string, sheetname: string): columnInExcel[]{
    const somepath= path.resolve(filePath);
    const workbook = XLSX.readFile(somepath);
    const worksheet = workbook.Sheets[sheetname];
    const convertedJsonData = XLSX.utils.sheet_to_json(worksheet);
    return convertedJsonData;
}