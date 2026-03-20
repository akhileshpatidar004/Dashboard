export function getMonthDifference(start: string, end: Date) {
  const startDate = new Date(start);

  return (
    (end.getFullYear() - startDate.getFullYear()) * 12 +
    (end.getMonth() - startDate.getMonth())
  );
}