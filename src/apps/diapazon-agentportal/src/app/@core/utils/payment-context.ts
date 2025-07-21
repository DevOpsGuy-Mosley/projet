import { PaymentStrategy } from "&app/agent-modules/models/payment-strategy.interface";

export class PaymentContext<T> {
  private paymentStrategy: PaymentStrategy<T>;

  setPaymentStrategy(paymentStrategy: PaymentStrategy<T>): void {
    this.paymentStrategy = paymentStrategy;
  }

  processPayment(paymentData: T) {
    this.paymentStrategy.processPayment(paymentData);
  }
}
