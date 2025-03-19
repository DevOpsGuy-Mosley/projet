import { PaymentStrategy } from "&app/agent-modules/models/payment-strategy.interface";
import { DlgCommonPaymentComponent } from "&app/agent-modules/agent-mandataire/payments/dlg-common-payment/dlg-common-payment.component";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { Injectable } from "@angular/core";
import { DialogService } from "&app/@shares/services/dialog/dialog.service";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import { EncryptionService } from "&app/@core/services/encryption/encryption.service";
import { VoyageSaveBeforePaymentDto } from "&app/agent-modules/models/azVoyage.module";
import { encryptData } from "../encryptData";

@Injectable()
export class VoyagePaymentStrategy
  implements PaymentStrategy<VoyageSaveBeforePaymentDto>
{
  constructor(
    private quoteBuyServiceService: QuoteBuyServiceService,
    private _dialogService: DialogService,
    private encryptionService: EncryptionService,
    private basicLoaderService: BasicLoaderService,
  ) {}
  processPayment(saveBeforePaymentData: VoyageSaveBeforePaymentDto): void {
    console.log("saveBeforePaymentData", saveBeforePaymentData);
    const newData = {
      data: encryptData(saveBeforePaymentData, this.encryptionService),
    };
    console.log("encryptData", newData);
    this.basicLoaderService.handleBundleLoading(true);
    this.quoteBuyServiceService.saveBeforePaymentVoyage(newData).subscribe({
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
}
