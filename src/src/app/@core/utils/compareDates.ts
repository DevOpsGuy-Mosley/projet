export function CompareDate(referenceDate: Date, dateToCompare: Date): boolean {
  if (referenceDate instanceof Date && dateToCompare instanceof Date) {
    return referenceDate.getTime() >= dateToCompare.getTime();
  }
  return false;
}

export function compareDateStric(
  referenceDate: Date,
  dateToCompare: Date,
): boolean {
  if (referenceDate instanceof Date && dateToCompare instanceof Date) {
    // Remove time portion by setting hours, minutes, seconds, and milliseconds to zero
    const refDateOnly = new Date(
      referenceDate.getFullYear(),
      referenceDate.getMonth(),
      referenceDate.getDate(),
    );
    const compareDateOnly = new Date(
      dateToCompare.getFullYear(),
      dateToCompare.getMonth(),
      dateToCompare.getDate(),
    );

    return compareDateOnly.getTime() < refDateOnly.getTime();
  }
  return false;
}
