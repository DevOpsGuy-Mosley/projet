import { PaymentStrategy } from "&app/agent-modules/models/payment-strategy.interface";
import { SycapaycontentDTO } from "&app/agent-modules/models/subscriptionDS";
import { DlgCommonPaymentComponent } from "&app/agent-modules/agent-mandataire/payments/dlg-common-payment/dlg-common-payment.component";

import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { Injectable } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";

@Injectable()
export class SecapayPaymentStrategy implements PaymentStrategy {
  getSycapaycontentResp: any;
  constructor(
    private quoteBuyServiceService: QuoteBuyServiceService,
    private dialog: MatDialog,
  ) {}
  processPayment(secapayData: SycapaycontentDTO): void {
    this.quoteBuyServiceService
      .saveBeforePayment(secapayData)
      .subscribe((data) => {
        if (data.apiStatus) {
          this.dialog.open(DlgCommonPaymentComponent, {
            data: data,
            width: "35%",
            disableClose: true,
          });
        }
      });
  }
}
