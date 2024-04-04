import { PaymentPeriodicity } from "&app/agent-modules/models";

export function paymentPeriodicityCalculetor(
  baseAmount: number,
  value: number,
): number {
  if (baseAmount !== undefined && value !== 0) {
    if (value === PaymentPeriodicity.MONTHLY) {
      return baseAmount;
    }
    if (value === PaymentPeriodicity.QUARTERLY) {
      return baseAmount * 3;
    }

    if (value === PaymentPeriodicity.BIANNUAL) {
      return baseAmount * 6;
    }
    if (value === PaymentPeriodicity.YEARLY) {
      return baseAmount * 12;
    }
  }
  return 0;
}
