export function calculateMinAge(dateSelected: Date) {
  const dob: Date = dateSelected || new Date();
  const yearofBirth: number = dob?.getFullYear();
  const today: number = new Date()?.getFullYear();
  const actage: number = today - yearofBirth;
  const minactage = actage + 5;

  return minactage;
}

export function actualAgeCalculation(dateSelected: Date) {
  const dob: Date = dateSelected || new Date();
  const yearofBirth: number = dob?.getFullYear();
  const today: number = new Date()?.getFullYear();
  const actualAge: number = today - yearofBirth;

  return actualAge;
}

export function contractDurationCalculation(
  birthOfDate: Date,
  maxAge: number,
): number | undefined {
  const isDate = birthOfDate instanceof Date;
  if (isDate) {
    const age = actualAgeCalculation(birthOfDate);
    const duration = maxAge - age;
    return duration;
  }

  return undefined;
}
