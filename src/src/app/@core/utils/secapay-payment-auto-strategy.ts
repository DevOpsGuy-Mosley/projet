import { DlgCommonPaymentComponent } from "&app/agent-modules/agent-mandataire/payments/dlg-common-payment/dlg-common-payment.component";
import { PaymentStrategy } from "&app/agent-modules/models/payment-strategy.interface";
import { GetPolicyContractnoLifeReq } from "&app/agent-modules/models/subscriptionDS";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { Injectable } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { EncryptionService } from "../services/encryption/encryption.service";
import { KEYENCRYPT } from "&app/@shares/constants";

@Injectable()
export class SecapayPaymentAutoStrategy implements PaymentStrategy {
  constructor(
    private quoteBuyServiceService: QuoteBuyServiceService,
    private dialog: MatDialog,
    private encryptionService: EncryptionService,
  ) {}
  processPayment(secapayData: GetPolicyContractnoLifeReq): void {
    const newData = { data: this.encryptData(secapayData) };
    this.quoteBuyServiceService.BuyNoLife(newData).subscribe((data) => {
      if (data.apiStatus) {
        this.dialog.open(DlgCommonPaymentComponent, {
          data: data,
          width: "35%",
          disableClose: true,
        });
      }
    });
  }

  encryptData(secapayData: GetPolicyContractnoLifeReq) {
    const secapayDataToJson = JSON.stringify(secapayData);
    const encryptedString = this.encryptionService.encryptString(
      secapayDataToJson,
      KEYENCRYPT,
    );

    return encryptedString;
  }
}
