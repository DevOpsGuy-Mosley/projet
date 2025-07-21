import { DlgCommonPaymentComponent } from "&app/agent-modules/agent-mandataire/payments/dlg-common-payment/dlg-common-payment.component";
import { PaymentStrategy } from "&app/agent-modules/models/payment-strategy.interface";
import { GetPolicyContractnoLifeReq } from "&app/agent-modules/models/subscriptionDS";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { Injectable } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";

@Injectable()
export class SecapayPaymentAPAStrategy implements PaymentStrategy {
  constructor(
    private quoteBuyServiceService: QuoteBuyServiceService,
    private dialog: MatDialog,
  ) {}
  processPayment(secapayData: GetPolicyContractnoLifeReq): void {
    this.quoteBuyServiceService.BuyNoLife(secapayData).subscribe((data) => {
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
