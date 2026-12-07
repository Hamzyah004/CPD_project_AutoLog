export function formatDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-');
  if (!year || !month || !day) {
    return isoDate;
  }
  return `${day.padStart(2, '0')}.${month.padStart(2, '0')}.${year}`;
}
