export function formatMonthYear(value: string) {
  if (!value) return '';
  const [year, month] = value.split('-');
  if (!year) return value;
  if (!month) return year;
  const date = new Date(Number(year), Number(month) - 1);
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export function dateRange(start: string, end: string, current: boolean) {
  const startLabel = formatMonthYear(start);
  const endLabel = current ? 'Present' : formatMonthYear(end);
  if (!startLabel && !endLabel) return '';
  return `${startLabel} — ${endLabel}`;
}
