import { Reporter, TestCase, TestResult, FullResult } from '@playwright/test/reporter';
import * as XLSX from 'xlsx';
import * as fs from 'fs';
import * as path from 'path';

class TestExecutionReport implements Reporter {
  results: Array<{
    Suite: string;
    'Test Title': string;
    'Test Tag': string;
    Status: string;
    'Duration (ms)': number;
    Error: string;
  } > = [];

  onTestEnd(test: TestCase, result: TestResult) {
    const describeTitles = test.titlePath().slice(2, -1);
    const fullSuiteName = describeTitles.length > 0 ? describeTitles.join(' > ') : 'Root';

    this.results.push({
      Suite: fullSuiteName,
      'Test Title': test.title,
      'Test Tag': test.tags.join(', '),
      Status: result.status.toUpperCase(),
      'Duration (ms)': result.duration,
      Error: result.error?.message
        ? result.error.message.replace(/\u001b\[[0-9;]*m/g, '')
        : '',
    });
  }

  onEnd(result: FullResult) {
    const outputDir = 'test-results';
    if (!fs.existsSync(outputDir)) {
      fs.mkdir(outputDir, { recursive: true });
    }

    const worksheet = XLSX.utils.json_to_sheet(this.results);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Execution Report');

    const getCurrentDate = Date.now()
    const filePath = path.join(outputDir, `Sanoy_BeverlyEllaine_Automation_Exam_ResultsReport_${getCurrentDate}.xlsx`);
    XLSX.writeFile(workbook, filePath);
    console.log(`\nExcel report generated: ${filePath}`);
  }
}

export default TestExecutionReport;
