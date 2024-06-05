import { PaymentStrategy } from "&app/agent-modules/models/payment-strategy.interface";
import { BuyPolicyContractLife } from "&app/agent-modules/models/subscriptionDS";
import { QuoteMngquoteBuySuccessmsgComponent } from "src/app/agent-modules/agent-mandataire/quotes/manage-quotes/quote-mngquote-buy-successmsg/quote-mngquote-buy-successmsg.component";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { Injectable } from "@angular/core";
<<<<<<< HEAD
import { DialogService } from "&app/@shares/services/dialog/dialog.service";

=======
import { MatDialog } from "@angular/material/dialog";
>>>>>>> e2e5e175 (refactor(update-angular): update material to material version 17 using)
@Injectable()
export class BuyPolicyContractLifeStrategy implements PaymentStrategy {
  constructor(
    private quoteBuyServiceService: QuoteBuyServiceService,
    private _dialogService: DialogService,
  ) {}
  processPayment(buyPolicyContractLifeValue: BuyPolicyContractLife): void {
    this.quoteBuyServiceService
      .BuyLife(buyPolicyContractLifeValue)
      .subscribe(async (data) => {
        if (data.apiStatus) {
          this._dialogService.showDialog(QuoteMngquoteBuySuccessmsgComponent);

          sessionStorage.setItem("policynum", data.contractNumber);
        }
      });
  }
}
