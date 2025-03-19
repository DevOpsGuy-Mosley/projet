import { PaymentStrategy } from "&app/agent-modules/models/payment-strategy.interface";

export class PaymentContext {
  private paymentStrategy: PaymentStrategy<unknown>;

  setPaymentStrategy(paymentStrategy: PaymentStrategy<unknown>): void {
    this.paymentStrategy = paymentStrategy;
  }

  processPayment<T>(paymentData: T) {
    this.paymentStrategy.processPayment(paymentData);
  }
}
