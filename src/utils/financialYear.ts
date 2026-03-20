export function getFinancialYearRange(date: Date) {
  const year =
    date.getMonth() >= 3
      ? date.getFullYear()
      : date.getFullYear() - 1;

  const start = new Date(year, 3, 1); // April 1
  const end = new Date(year + 1, 2, 31); // March 31

  return { start, end };
}