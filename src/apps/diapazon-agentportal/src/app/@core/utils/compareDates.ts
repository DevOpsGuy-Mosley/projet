export function CompareDate(referenceDate: Date, dateToCompare: Date): boolean {
  if (referenceDate instanceof Date && dateToCompare instanceof Date) {
    return referenceDate.getTime() >= dateToCompare.getTime();
  }
  return false;
}
