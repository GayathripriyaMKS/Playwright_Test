import fs from 'fs';
import path from 'path';

// Reads a JSON file from the testdata folder
export function readTestData<T>(fileName: string): T {
  const filePath = path.join(__dirname, '..', 'testdata', fileName);
  return JSON.parse(fs.readFileSync(filePath, 'utf-8')) as T;
}

export type WikiSearchRow = {
  term: string;
  // Expected article heading, or null when Wikipedia should show no results
  expectedHeading: string | null;
};
