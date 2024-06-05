import { DlgCommonPaymentComponent } from "&app/agent-modules/agent-mandataire/payments/dlg-common-payment/dlg-common-payment.component";
import { PaymentStrategy } from "&app/agent-modules/models/payment-strategy.interface";
import { GetPolicyContractnoLifeReq } from "&app/agent-modules/models/subscriptionDS";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { Injectable } from "@angular/core";
<<<<<<< HEAD
=======
import { MatDialog } from "@angular/material/dialog";
>>>>>>> e2e5e175 (refactor(update-angular): update material to material version 17 using)
import { EncryptionService } from "../services/encryption/encryption.service";
import { KEYENCRYPT } from "&app/@shares/constants";
import { DialogService } from "&app/@shares/services/dialog/dialog.service";

@Injectable()
export class SecapayPaymentAutoStrategy implements PaymentStrategy {
  constructor(
    private quoteBuyServiceService: QuoteBuyServiceService,
    private _dialogService: DialogService,
    private encryptionService: EncryptionService,
  ) {}
  processPayment(secapayData: GetPolicyContractnoLifeReq): void {
    const newData = { data: this.encryptData(secapayData) };
    this.quoteBuyServiceService.BuyNoLife(newData).subscribe((data) => {
      if (data.apiStatus) {
        this._dialogService.showDialog(DlgCommonPaymentComponent, {
          data: data,
          sycapayPaymentValueFrmForms:
            this.quoteBuyServiceService.sycapayPaymentValueFrmForms,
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
