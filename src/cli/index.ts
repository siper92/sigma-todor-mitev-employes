#!/usr/bin/env node

import { readFileSync } from 'fs';
import { resolve } from 'path';
import { CSVProcessor } from '@/services/csvProcessor';
import { getErrorMessage } from '@lib/errors';
import { MaxFileSize, MaxFileSizeMB } from '@lib/consts';

async function getValidFilePath(args: string[]): Promise<string> {
  if (args.length === 0) {
    return '';
  }

  const csvFilePath = resolve(args[0]);

  const fileStats = await import('fs/promises').then(fs =>
    fs.stat(csvFilePath)
  );
  if (fileStats.size > MaxFileSize) {
    console.error(`Error: File size exceeds the limit of ${MaxFileSizeMB}MB`);
    return '';
  }

  return csvFilePath;
}

async function main() {
  try {
    const args = process.argv.slice(2);
    let csvFilePath = await getValidFilePath(args);
    if (!csvFilePath) {
      console.error('Usage: npm run cli <csv-file-path>');
      console.error('Example: npm run cli data.csv');
      process.exit(1);
    }

    console.log(`Processing CSV file: ${csvFilePath}`);
    const csvContent = readFileSync(csvFilePath, 'utf-8');

    if (!csvContent.trim()) {
      console.error('Error: CSV file is empty');
      process.exit(1);
    }

    const result = await CSVProcessor.processCSV(csvContent);

    const { longestWorkingPair } = result;
    if (longestWorkingPair.totalDays === 0) {
      console.log(
        'No employee pairs found working together on common projects'
      );
    } else {
      console.log(
        `${longestWorkingPair.empId1}, ${longestWorkingPair.empId2}, ${longestWorkingPair.totalDays}`
      );
    }

    if (args.includes('--verbose') || args.includes('-v')) {
      console.log('\n--- Detailed Breakdown ---');
      console.log('Employee Pair | Project | Days Worked');
      console.log('-------------|---------|------------');

      const pairCollaborations = result.allCollaborations.filter(
        c =>
          c.empId1 === longestWorkingPair.empId1 &&
          c.empId2 === longestWorkingPair.empId2
      );

      for (const collab of pairCollaborations) {
        console.log(
          `${collab.empId1}, ${collab.empId2} | ${collab.projectId} | ${collab.daysWorked}`
        );
      }
    }
  } catch (error) {
    console.error('Error processing CSV file:');
    console.error(getErrorMessage(error));
    process.exit(1);
  }
}

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
});

process.on('uncaughtException', error => {
  console.error('Uncaught Exception:', error);
  process.exit(1);
});

if (require.main === module) {
  main();
}
