export const isOnLinePayment = (paymentMethod: string): boolean => {
  const electronicPaymentMethods: string[] = ["MP001", "Master", "VISA"];
  return electronicPaymentMethods.includes(paymentMethod);
};
