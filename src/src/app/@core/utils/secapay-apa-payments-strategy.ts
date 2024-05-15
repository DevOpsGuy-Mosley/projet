import { PaymentStrategy } from "&app/agent-modules/models/payment-strategy.interface";
import { SycapaycontentDTO } from "&app/agent-modules/models/subscriptionDS";
import { DlgCommonPaymentComponent } from "&app/agent-modules/payments/dlg-common-payment/dlg-common-payment.component";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { Injectable } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { EncryptionService } from "../services/encryption/encryption.service";
import { KEYENCRYPT } from "&app/@shares/constants";

@Injectable()
export class SecapayApaPaymentStrategy implements PaymentStrategy {
  getSycapaycontentResp: any;
  constructor(
    private quoteBuyServiceService: QuoteBuyServiceService,
    private dialog: MatDialog,
    private encryptionService: EncryptionService,
  ) {}
  processPayment(secapayData: SycapaycontentDTO): void {
    console.log("secapayData", secapayData);
    const newData = { data: this.encryptData(secapayData) };

    this.quoteBuyServiceService
      .saveBeforePaymentApa(newData)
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

  encryptData(secapayData: SycapaycontentDTO) {
    const secapayDataToJson = JSON.stringify(secapayData);
    const encryptedString = this.encryptionService.encryptString(
      secapayDataToJson,
      KEYENCRYPT,
    );

    return encryptedString;
  }
}
