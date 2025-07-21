export interface PaymentStrategy<T> {
  processPayment(paymentData: T): void;
}
