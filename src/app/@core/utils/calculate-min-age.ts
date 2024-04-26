export function calculateMinAge(dateSelected: Date) {
  const dob: Date = dateSelected || new Date();
  const yearofBirth: number = dob?.getFullYear();
  const today: number = new Date()?.getFullYear();
  const actage: number = today - yearofBirth;
  const minactage = actage + 5;

  return minactage;
}
