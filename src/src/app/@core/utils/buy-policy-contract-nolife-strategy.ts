import { PaymentStrategy } from "&app/agent-modules/models/payment-strategy.interface";
import { GetPolicyContractnoLifeReq } from "&app/agent-modules/models/subscriptionDS";

export class BuyPolicyContractNoLifeStrategy implements PaymentStrategy {
  processPayment(paymentData: GetPolicyContractnoLifeReq): void {
    console.log("buyPolicyContractLifeValue", paymentData);
    // Perform credit card payment processing logic here
  }
}
