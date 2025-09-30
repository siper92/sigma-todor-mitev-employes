import { CSVProcessor } from '../csvProcessor';

describe('CSVProcessor', () => {
  describe('processCSV', () => {
    describe('Basic functionality', () => {
      it('should process simple two-employee collaboration', async () => {
        const csv = `EmpID, ProjectID, DateFrom, DateTo
143, 12, 2013-11-01, 2014-01-05
143, 10, 2009-01-01, 2012-05-18
218, 10, 2012-05-16, NULL`;

        const result = await CSVProcessor.processCSV(csv);
        expect(result.longestWorkingPair).toBeDefined();
        expect(result.longestWorkingPair.empId1).toBe(143);
        expect(result.longestWorkingPair.empId2).toBe(218);
        expect(result.longestWorkingPair.totalDays).toBe(3);
        expect(result.allCollaborations).toHaveLength(1);
      });

      it('should handle multiple projects and employees', async () => {
        const csv = `EmpID, ProjectID, DateFrom, DateTo
143, 12, 2013-11-01, 2014-01-05
143, 10, 2009-01-01, 2012-05-18
218, 10, 2012-05-16, NULL
218, 12, 2013-12-01, 2014-02-01
300, 12, 2013-11-15, 2014-01-15`;

        const result = await CSVProcessor.processCSV(csv);
        expect(result.longestWorkingPair).toBeDefined();
        expect(result.longestWorkingPair.empId1).toBe(143);
        expect(result.longestWorkingPair.empId2).toBe(300);
        expect(result.longestWorkingPair.totalDays).toBe(52);
        expect(result.allCollaborations).toHaveLength(4);
      });
    });
  });
});
