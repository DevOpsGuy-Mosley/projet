import { PAYMENT_METHODS } from "&app/@shares/constants";

export const currentPaymentType = (paymentmethod: string) => {
  return PAYMENT_METHODS.find(
    (paymentMethod) => paymentMethod.value === paymentmethod,
  );
};
