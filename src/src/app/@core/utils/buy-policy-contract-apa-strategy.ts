import { DialogService } from "&app/@shares/services/dialog/dialog.service";
import { QuoteMngquoteBuySuccessmsgComponent } from "&app/agent-modules/agent-mandataire/quotes/manage-quotes/quote-mngquote-buy-successmsg/quote-mngquote-buy-successmsg.component";
import { PaymentStrategy } from "&app/agent-modules/models/payment-strategy.interface";
import { GetPolicyContractnoApaReq } from "&app/agent-modules/models/subscriptionDS";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { Injectable } from "@angular/core";
<<<<<<< HEAD

=======
import { MatDialog } from "@angular/material/dialog";
>>>>>>> e2e5e175 (refactor(update-angular): update material to material version 17 using)
@Injectable()
export class BuyPolicyContractAPAStrategy implements PaymentStrategy {
  constructor(
    private quoteBuyServiceService: QuoteBuyServiceService,
    private _dialogService: DialogService,
  ) {}

  processPayment(buyPolicyContractLifeValue: GetPolicyContractnoApaReq) {
    this.quoteBuyServiceService
      .BuyApa(buyPolicyContractLifeValue)
      .subscribe(async (data) => {
        if (data.apiStatus) {
          this._dialogService.showDialog(QuoteMngquoteBuySuccessmsgComponent);

          sessionStorage.setItem("policynum", data.contractNumber);
        }
      });
  }
}
