export const handleMedicalExpensesCaculate = (
  deathMontValue: number,
  partialValue: number
) => {
  return deathMontValue !== null ? (partialValue / 100) * deathMontValue : 0;
};
