import 'dayjs/locale/ru';

import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';

dayjs.extend(customParseFormat);
dayjs.locale('ru');

export const parseDate = (
  dateString: string | Date | dayjs.Dayjs | null | undefined
): dayjs.Dayjs | null => {
  if (!dateString) return null;

  try {
    if (dateString instanceof Date) {
      return dayjs(dateString);
    }

    const date = dayjs(dateString, 'DD.MM.YYYY');

    return date.isValid() ? date : null;
  } catch {
    return null;
  }
};

export const compareDates = (
  dateA: string | Date | null | undefined,
  dateB: string | Date | null | undefined,
  sortOrder: 'asc' | 'desc' = 'asc'
): number => {
  const a = parseDate(dateA);
  const b = parseDate(dateB);

  if (!a && !b) return 0;
  if (!a) return 1;
  if (!b) return -1;

  if (sortOrder === 'asc') {
    return a.isBefore(b) ? -1 : a.isAfter(b) ? 1 : 0;
  } else {
    return a.isAfter(b) ? -1 : a.isBefore(b) ? 1 : 0;
  }
};
