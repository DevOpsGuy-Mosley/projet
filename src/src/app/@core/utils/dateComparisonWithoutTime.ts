export const dateComparisonWithoutTime = (
  referenceDate: Date,
  dateToCompare: Date,
): boolean => {
  if (referenceDate instanceof Date && dateToCompare instanceof Date) {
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
};
