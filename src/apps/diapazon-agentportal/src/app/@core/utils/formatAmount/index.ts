export function formatAmount(amount: string | number): number {
  return Number(amount.toString().replace(/\s/g, ""));
}
