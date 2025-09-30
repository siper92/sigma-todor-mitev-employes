export interface EmployeeProjectRecord {
  empId: number;
  projectId: number;
  dateFrom: Date;
  dateTo: Date | null;
}

export interface EmployeePair {
  empId1: number;
  empId2: number;
  totalDays: number;
}

export interface ProjectCollaboration {
  empId1: number;
  empId2: number;
  projectId: number;
  daysWorked: number;
}

export interface ProcessingResult {
  longestWorkingPair: EmployeePair;
  allCollaborations: ProjectCollaboration[];
}

export interface CSVParsingError {
  message: string;
  line?: number;
  field?: string;
}
