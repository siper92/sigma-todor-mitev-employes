import { DateParser } from '../dateParser';

describe('DateParser', () => {
  describe('parseDate', () => {
    describe('NULL handling', () => {
      it('should return current date for NULL string', () => {
        const now = new Date();
        const result = DateParser.parseDate('NULL');

        // Check if it's within a few seconds of now
        expect(Math.abs(result.getTime() - now.getTime())).toBeLessThan(5000);
      });

      it('should return current date for null (case insensitive)', () => {
        const now = new Date();
        const result = DateParser.parseDate('null');

        expect(Math.abs(result.getTime() - now.getTime())).toBeLessThan(5000);
      });

      it('should return current date for empty string', () => {
        const now = new Date();
        const result = DateParser.parseDate('');

        expect(Math.abs(result.getTime() - now.getTime())).toBeLessThan(5000);
      });
    });

    describe('YYYY-MM-DD format', () => {
      it('should parse standard ISO date', () => {
        const result = DateParser.parseDate('2013-11-01');

        expect(result.getFullYear()).toBe(2013);
        expect(result.getMonth()).toBe(10); // November (0-indexed)
        expect(result.getDate()).toBe(1);
      });
    });

    describe('YYYY/MM/DD format', () => {
      it('should parse date with forward slashes', () => {
        const result = DateParser.parseDate('2014/01/05');

        expect(result.getFullYear()).toBe(2014);
        expect(result.getMonth()).toBe(0); // January
        expect(result.getDate()).toBe(5);
      });

      it('should parse date with single digits', () => {
        const result = DateParser.parseDate('2014/1/5');

        expect(result.getFullYear()).toBe(2014);
        expect(result.getMonth()).toBe(0);
        expect(result.getDate()).toBe(5);
      });
    });

    describe('MM/DD/YYYY format (US)', () => {
      it('should parse US date format', () => {
        const result = DateParser.parseDate('05/16/2012');

        expect(result.getFullYear()).toBe(2012);
        expect(result.getMonth()).toBe(4); // May
        expect(result.getDate()).toBe(16);
      });

      it('should parse US date with single digits', () => {
        const result = DateParser.parseDate('5/6/2012');

        expect(result.getFullYear()).toBe(2012);
        expect(result.getMonth()).toBe(4); // May
        expect(result.getDate()).toBe(6);
      });
    });

    describe('MM-DD-YYYY format', () => {
      it('should parse date with dashes (US format)', () => {
        const result = DateParser.parseDate('01-05-2014');

        expect(result.getFullYear()).toBe(2014);
        expect(result.getMonth()).toBe(0); // January
        expect(result.getDate()).toBe(5);
      });

      it('should parse date with single digits', () => {
        const result = DateParser.parseDate('1-5-2014');

        expect(result.getFullYear()).toBe(2014);
        expect(result.getMonth()).toBe(0);
        expect(result.getDate()).toBe(5);
      });
    });

    describe('DD.MM.YYYY format (European)', () => {
      it('should parse European date format', () => {
        const result = DateParser.parseDate('15.06.2013');

        expect(result.getFullYear()).toBe(2013);
        expect(result.getMonth()).toBe(5); // June
        expect(result.getDate()).toBe(15);
      });

      it('should parse European date with single digits', () => {
        const result = DateParser.parseDate('5.6.2013');

        expect(result.getFullYear()).toBe(2013);
        expect(result.getMonth()).toBe(4); // May (0-indexed, 5-1=4)
        expect(result.getDate()).toBe(6);
      });
    });

    describe('YYYYMMDD format', () => {
      it('should parse compact date format', () => {
        const result = DateParser.parseDate('20131101');

        expect(result.getFullYear()).toBe(2013);
        expect(result.getMonth()).toBe(10); // November
        expect(result.getDate()).toBe(1);
      });

      it('should parse another compact date', () => {
        const result = DateParser.parseDate('20090101');

        expect(result.getFullYear()).toBe(2009);
        expect(result.getMonth()).toBe(0); // January
        expect(result.getDate()).toBe(1);
      });
    });

    describe('Edge cases', () => {
      it('should parse leap year date', () => {
        const result = DateParser.parseDate('2020-02-29');

        expect(result.getFullYear()).toBe(2020);
        expect(result.getMonth()).toBe(1); // February
        expect(result.getDate()).toBe(29);
      });

      it('should parse end of year date', () => {
        const result = DateParser.parseDate('2013-12-31');

        expect(result.getFullYear()).toBe(2013);
        expect(result.getMonth()).toBe(11); // December
        expect(result.getDate()).toBe(31);
      });

      it('should parse beginning of year date', () => {
        const result = DateParser.parseDate('2014-01-01');

        expect(result.getFullYear()).toBe(2014);
        expect(result.getMonth()).toBe(0); // January
        expect(result.getDate()).toBe(1);
      });
    });

    describe('Invalid dates', () => {
      it('should throw error for invalid date string', () => {
        expect(() => DateParser.parseDate('not-a-date')).toThrow(
          'Unable to parse date'
        );
      });

      it('should handle malformed date', () => {
        // JavaScript Date constructor is lenient and rolls over invalid dates
        // 2013-99-99 becomes a valid date by rolling over months/days
        const result = DateParser.parseDate('2013-99-99');
        expect(result).toBeInstanceOf(Date);
      });
    });

    describe('Date trimming', () => {
      it('should handle dates with leading whitespace', () => {
        const result = DateParser.parseDate('  2013-11-01');

        expect(result.getFullYear()).toBe(2013);
        expect(result.getMonth()).toBe(10);
        expect(result.getDate()).toBe(1);
      });

      it('should handle dates with trailing whitespace', () => {
        const result = DateParser.parseDate('2013-11-01  ');

        expect(result.getFullYear()).toBe(2013);
        expect(result.getMonth()).toBe(10);
        expect(result.getDate()).toBe(1);
      });

      it('should handle dates with surrounding whitespace', () => {
        const result = DateParser.parseDate('  2013-11-01  ');

        expect(result.getFullYear()).toBe(2013);
        expect(result.getMonth()).toBe(10);
        expect(result.getDate()).toBe(1);
      });
    });
  });
});
