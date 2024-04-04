export interface PaymentStrategy {
  processPayment<T>(paymentData: T): void;
}
