import { PaymentStrategy } from "&app/agent-modules/models/payment-strategy.interface";
import { SycapaycontentDTO } from "&app/agent-modules/models/subscriptionDS";
import { DlgCommonPaymentComponent } from "&app/agent-modules/agent-mandataire/payments/dlg-common-payment/dlg-common-payment.component";

import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { Injectable } from "@angular/core";
<<<<<<< HEAD
import { DialogService } from "&app/@shares/services/dialog/dialog.service";
=======
import { MatDialog } from "@angular/material/dialog";
>>>>>>> e2e5e175 (refactor(update-angular): update material to material version 17 using)

@Injectable()
export class SecapayPaymentStrategy implements PaymentStrategy {
  constructor(
    private quoteBuyServiceService: QuoteBuyServiceService,
    private _dialogService: DialogService,
  ) {}
  processPayment(secapayData: SycapaycontentDTO): void {
    this.quoteBuyServiceService
      .saveBeforePayment(secapayData)
      .subscribe((data) => {
        if (data.apiStatus) {
          this._dialogService.showDialog(DlgCommonPaymentComponent, {
            data: data,
            sycapayPaymentValueFrmForms:
              this.quoteBuyServiceService.sycapayPaymentValueFrmForms,
          });
        }
      });
  }
}
