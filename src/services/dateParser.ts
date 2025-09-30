export class DateParser {
  static parseDate(dateString: string): Date {
    const trimmed = dateString?.trim() || '';
    if (!trimmed || trimmed.toLowerCase() === 'null') {
      return new Date();
    }

    return this.parseSpecificFormats(trimmed);
  }

  private static parseSpecificFormats(dateString: string): Date {
    const nativeDate = new Date(dateString);
    if (!isNaN(nativeDate.getTime())) {
      return nativeDate;
    }

    // YYYY-MM-DD or YYYY-M-D
    if (/^\d{4}-\d{1,2}-\d{1,2}$/.test(dateString)) {
      return new Date(dateString);
    }

    // YYYY/MM/DD or YYYY/M/D
    if (/^\d{4}\/\d{1,2}\/\d{1,2}$/.test(dateString)) {
      const [year, month, day] = dateString.split('/');
      return new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
    }

    // MM/DD/YYYY or M/D/YYYY (assuming US format)
    if (/^\d{1,2}\/\d{1,2}\/\d{4}$/.test(dateString)) {
      const [month, day, year] = dateString.split('/');
      return new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
    }

    // MM-DD-YYYY or M-D-YYYY
    if (/^\d{1,2}-\d{1,2}-\d{4}$/.test(dateString)) {
      const [month, day, year] = dateString.split('-');
      return new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
    }

    // DD.MM.YYYY or D.M.YYYY (European format)
    if (/^\d{1,2}\.\d{1,2}\.\d{4}$/.test(dateString)) {
      const [day, month, year] = dateString.split('.');
      return new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
    }

    // YYYYMMDD
    if (/^\d{8}$/.test(dateString)) {
      const year = parseInt(dateString.substring(0, 4));
      const month = parseInt(dateString.substring(4, 6)) - 1;
      const day = parseInt(dateString.substring(6, 8));
      return new Date(year, month, day);
    }

    const fallbackDate = new Date(dateString);
    if (isNaN(fallbackDate.getTime())) {
      throw new Error(`Unable to parse date: ${dateString}`);
    }

    return fallbackDate;
  }
}
