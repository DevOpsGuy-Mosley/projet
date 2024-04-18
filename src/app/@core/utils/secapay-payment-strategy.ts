import { DlgCommonPaymentComponent } from "&app/agent-modules/dlg-common-payment/dlg-common-payment.component";
import { PaymentStrategy } from "&app/agent-modules/models/payment-strategy.interface";
import { SycapaycontentDTO } from "&app/agent-modules/models/subscriptionDS";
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
      .GetSycapaycontent(secapayData)
      .subscribe((data) => {
        if (data.apiStatus) {
          this.dialog.open(DlgCommonPaymentComponent, {
            data: {
              secapayresp: data,
              formValues: { totamt: secapayData.amount },
            },
            height: "60%",
            width: "60%",
          });
        }
      });
  }
}
