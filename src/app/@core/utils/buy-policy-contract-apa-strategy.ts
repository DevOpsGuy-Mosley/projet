import { PaymentStrategy } from "&app/agent-modules/models/payment-strategy.interface";
import { GetPolicyContractnoApaReq } from "&app/agent-modules/models/subscriptionDS";
import { QuoteMngquoteBuySuccessmsgComponent } from "&app/agent-modules/qoutes/manage-quotes/quote-mngquote-buy-successmsg/quote-mngquote-buy-successmsg.component";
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
