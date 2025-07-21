export const isOnLinePayment = (paymentMethod: string): boolean => {
  const electronicPaymentMethods: string[] = ["MP001", "MP005", "MP002"];
  return electronicPaymentMethods.includes(paymentMethod);
};
