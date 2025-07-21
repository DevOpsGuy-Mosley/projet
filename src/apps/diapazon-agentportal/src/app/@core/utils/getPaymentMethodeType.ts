export function getPaymentMethodeType(paymentmethod: string): {
  paymentMethodType: number;
  channelCode: string;
} {
  const paymentMethodMap: {
    [key: string]: { paymentMethodType: number; channelCode: string };
  } = {
    MP001: { paymentMethodType: 0, channelCode: "MP001" },
    VISA: { paymentMethodType: 2, channelCode: "MP002" },
  };

  const defaultPaymentData = { paymentMethodType: 3, channelCode: "MP002" };

  const paymentData = paymentMethodMap[paymentmethod] || defaultPaymentData;
  return paymentData;
}
