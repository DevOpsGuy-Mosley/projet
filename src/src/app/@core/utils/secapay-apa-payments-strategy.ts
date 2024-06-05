import { PaymentStrategy } from "&app/agent-modules/models/payment-strategy.interface";
import { SycapaycontentDTO } from "&app/agent-modules/models/subscriptionDS";
import { DlgCommonPaymentComponent } from "&app/agent-modules/agent-mandataire/payments/dlg-common-payment/dlg-common-payment.component";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { Injectable } from "@angular/core";
<<<<<<< HEAD
=======
import { MatDialog } from "@angular/material/dialog";
>>>>>>> e2e5e175 (refactor(update-angular): update material to material version 17 using)
import { EncryptionService } from "../services/encryption/encryption.service";
import { KEYENCRYPT } from "&app/@shares/constants";
import { DialogService } from "&app/@shares/services/dialog/dialog.service";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";

@Injectable()
export class SecapayApaPaymentStrategy implements PaymentStrategy {
  constructor(
    private quoteBuyServiceService: QuoteBuyServiceService,
    private _dialogService: DialogService,
    private encryptionService: EncryptionService,
    private basicLoaderService: BasicLoaderService,
  ) {}
  processPayment(secapayData: SycapaycontentDTO): void {
    const newData = { data: this.encryptData(secapayData) };
    this.basicLoaderService.handleBundleLoading(true);
    this.quoteBuyServiceService.saveBeforePaymentApa(newData).subscribe({
      next: (data) => {
        this.quoteBuyServiceService.isStartPaymentSubmited = false;
        this.basicLoaderService.handleBundleLoading(false);
        if (data.apiStatus) {
          const dialogRef = this._dialogService.showDialog(
            DlgCommonPaymentComponent,
            {
              data: data,
              sycapayPaymentValueFrmForms:
                this.quoteBuyServiceService.sycapayPaymentValueFrmForms,
            },
          );

          dialogRef.afterClosed().subscribe(() => {
            this.quoteBuyServiceService.isStartPaymentSubmited = false;
          });
        }
      },
      error: () => {
        this.basicLoaderService.handleBundleLoading(false);
        this.quoteBuyServiceService.isStartPaymentSubmited = false;
      },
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
