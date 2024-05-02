export interface PaymentStrategy {
  processPayment(paymentData: unknown): void;
}
