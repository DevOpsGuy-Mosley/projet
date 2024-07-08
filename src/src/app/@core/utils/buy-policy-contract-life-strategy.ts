import { PaymentStrategy } from "&app/agent-modules/models/payment-strategy.interface";
import { BuyPolicyContractLife } from "&app/agent-modules/models/subscriptionDS";
import { QuoteMngquoteBuySuccessmsgComponent } from "src/app/agent-modules/agent-mandataire/quotes/manage-quotes/quote-mngquote-buy-successmsg/quote-mngquote-buy-successmsg.component";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { Injectable } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";

@Injectable()
export class BuyPolicyContractLifeStrategy implements PaymentStrategy {
  constructor(
    private quoteBuyServiceService: QuoteBuyServiceService,
    private dialog: MatDialog,
  ) {}
  processPayment(buyPolicyContractLifeValue: BuyPolicyContractLife): void {
    this.quoteBuyServiceService
      .BuyLife(buyPolicyContractLifeValue)
      .subscribe(async (data) => {
        if (data.apiStatus) {
          this.dialog.open(QuoteMngquoteBuySuccessmsgComponent);

          sessionStorage.setItem("policynum", data.contractNumber);
        }
      });
  }
}
