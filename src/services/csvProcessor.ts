import { DateParser } from './dateParser';
import {
  EmployeePair,
  EmployeeProjectRecord,
  ProcessingResult,
  ProjectCollaboration,
} from '@/types';
import { getErrorMessage } from '@lib/errors';

export class CSVProcessor {
  static async processCSV(csvContent: string): Promise<ProcessingResult> {
    try {
      const records = this.parseCSVContent(csvContent);
      const collaborations = this.calculateCollaborations(records);
      const longestWorkingPair = this.findLongestWorkingPair(collaborations);

      return {
        longestWorkingPair,
        allCollaborations: collaborations,
      };
    } catch (error) {
      throw new Error(`CSV processing failed: ${getErrorMessage(error)}`);
    }
  }

  private static parseCSVContent(csvContent: string): EmployeeProjectRecord[] {
    const lines = csvContent.trim().split('\n');
    const records: EmployeeProjectRecord[] = [];

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;
      if (i === 0 && this.hasHeader(line)) continue; // Skip header

      try {
        const record = this.parseLine(line, i + 1);
        records.push(record);
      } catch (error) {
        throw new Error(
          `Error parsing line ${i + 1}: ${getErrorMessage(error)}`
        );
      }
    }

    return records;
  }

  private static hasHeader(firstLine: string): boolean {
    const fields = this.splitCSVLine(firstLine);
    return fields.some(
      field =>
        field.toLowerCase().includes('emp') ||
        field.toLowerCase().includes('project') ||
        field.toLowerCase().includes('date')
    );
  }

  private static parseLine(
    line: string,
    lineNumber: number
  ): EmployeeProjectRecord {
    const fields = this.splitCSVLine(line);

    if (fields.length < 4) {
      throw new Error(
        `Line ${lineNumber} has ${fields.length} fields, expected 4`
      );
    }

    const empId = parseInt(fields[0].trim());
    const projectId = parseInt(fields[1].trim());
    const dateFromStr = fields[2].trim();
    const dateToStr = fields[3].trim();

    if (isNaN(empId)) {
      throw new Error(`Invalid employee ID: ${fields[0]}`);
    }

    if (isNaN(projectId)) {
      throw new Error(`Invalid project ID: ${fields[1]}`);
    }

    const dateFrom = DateParser.parseDate(dateFromStr);
    const dateTo =
      dateToStr.toLowerCase() === 'null'
        ? null
        : DateParser.parseDate(dateToStr);

    // Validate that dateFrom is not after dateTo
    if (dateTo && dateFrom > dateTo) {
      throw new Error(
        `DateFrom (${dateFromStr}) is after DateTo (${dateToStr})`
      );
    }

    return {
      empId,
      projectId,
      dateFrom,
      dateTo,
    };
  }

  private static splitCSVLine(line: string): string[] {
    const fields: string[] = [];
    let current = '';
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
      const char = line[i];

      if (char === '"') {
        inQuotes = !inQuotes;
      } else if (char === ',' && !inQuotes) {
        fields.push(current);
        current = '';
      } else {
        current += char;
      }
    }

    if (current) {
      fields.push(current);
    }

    return fields;
  }

  private static calculateCollaborations(
    records: EmployeeProjectRecord[]
  ): ProjectCollaboration[] {
    const collaborations: ProjectCollaboration[] = [];
    const employeeIds = [...new Set(records.map(r => r.empId))];

    // Generate all employee pairs
    for (let i = 0; i < employeeIds.length; i++) {
      for (let j = i + 1; j < employeeIds.length; j++) {
        const emp1 = employeeIds[i];
        const emp2 = employeeIds[j];

        const emp1Records = records.filter(r => r.empId === emp1);
        const emp2Records = records.filter(r => r.empId === emp2);

        const commonProjectCollabs = this.findCommonProjectCollaborations(
          emp1,
          emp2,
          emp1Records,
          emp2Records
        );
        collaborations.push(...commonProjectCollabs);
      }
    }

    return collaborations;
  }

  private static findCommonProjectCollaborations(
    emp1: number,
    emp2: number,
    emp1Records: EmployeeProjectRecord[],
    emp2Records: EmployeeProjectRecord[]
  ): ProjectCollaboration[] {
    const collaborations: ProjectCollaboration[] = [];

    const emp1Projects = new Set(emp1Records.map(r => r.projectId));
    const emp2Projects = new Set(emp2Records.map(r => r.projectId));
    const commonProjects = [...emp1Projects].filter(p => emp2Projects.has(p));

    for (const projectId of commonProjects) {
      const emp1ProjectRecords = emp1Records.filter(
        r => r.projectId === projectId
      );
      const emp2ProjectRecords = emp2Records.filter(
        r => r.projectId === projectId
      );

      let totalOverlapDays = 0;
      for (const emp1Record of emp1ProjectRecords) {
        for (const emp2Record of emp2ProjectRecords) {
          const overlapDays = this.calculateOverlapDays(emp1Record, emp2Record);
          totalOverlapDays += overlapDays;
        }
      }

      if (totalOverlapDays > 0) {
        collaborations.push({
          empId1: Math.min(emp1, emp2),
          empId2: Math.max(emp1, emp2),
          projectId,
          daysWorked: totalOverlapDays,
        });
      }
    }

    return collaborations;
  }

  private static calculateOverlapDays(
    record1: EmployeeProjectRecord,
    record2: EmployeeProjectRecord
  ): number {
    const start1 = record1.dateFrom;
    const end1 = record1.dateTo || new Date();
    const start2 = record2.dateFrom;
    const end2 = record2.dateTo || new Date();

    // overlap starts at the latest data (Math.max)
    const overlapStart = new Date(Math.max(start1.getTime(), start2.getTime()));
    // overlap ends at the earliest date (Math.min)
    const overlapEnd = new Date(Math.min(end1.getTime(), end2.getTime()));

    if (overlapStart > overlapEnd) {
      return 0; // No overlap
    }

    // Calculate difference in days
    const diffTime = overlapEnd.getTime() - overlapStart.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1; // +1 to include both start and end days
  }

  private static findLongestWorkingPair(
    collaborations: ProjectCollaboration[]
  ): EmployeePair {
    const pairTotals = new Map<string, EmployeePair>();

    for (const collab of collaborations) {
      const pairKey = `${collab.empId1}-${collab.empId2}`;

      if (pairTotals.has(pairKey)) {
        const existing = pairTotals.get(pairKey)!;
        existing.totalDays += collab.daysWorked;
      } else {
        pairTotals.set(pairKey, {
          empId1: collab.empId1,
          empId2: collab.empId2,
          totalDays: collab.daysWorked,
        });
      }
    }

    let longestPair: EmployeePair = { empId1: 0, empId2: 0, totalDays: 0 };

    for (const pair of pairTotals.values()) {
      if (pair.totalDays > longestPair.totalDays) {
        longestPair = pair;
      }
    }

    return longestPair;
  }
}
