import { QuoteMngquoteBuySuccessmsgComponent } from "&app/agent-modules/agent-mandataire/quotes/manage-quotes/quote-mngquote-buy-successmsg/quote-mngquote-buy-successmsg.component";
import { PaymentStrategy } from "&app/agent-modules/models/payment-strategy.interface";
import { GetPolicyContractnoApaReq } from "&app/agent-modules/models/subscriptionDS";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { Injectable } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";

@Injectable()
export class BuyPolicyContractAPAStrategy implements PaymentStrategy {
  constructor(
    private quoteBuyServiceService: QuoteBuyServiceService,
    private dialog: MatDialog,
  ) {}

  processPayment(buyPolicyContractLifeValue: GetPolicyContractnoApaReq) {
    this.quoteBuyServiceService
      .BuyApa(buyPolicyContractLifeValue)
      .subscribe(async (data) => {
        if (data.apiStatus) {
          this.dialog.open(QuoteMngquoteBuySuccessmsgComponent);

          sessionStorage.setItem("policynum", data.contractNumber);
        }
      });
  }
}
