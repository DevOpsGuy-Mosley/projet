import { EncryptionService } from "&app/@core/services/encryption/encryption.service";
import { encryptData } from "&app/@core/utils/encryptData";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import { DialogService } from "&app/@shares/services/dialog/dialog.service";
import { DlgCommonPaymentComponent } from "&app/agent-modules/agent-mandataire/payments/dlg-common-payment/dlg-common-payment.component";
import { VoyageSaveBeforePaymentDto } from "&app/agent-modules/models/azVoyage.module";
import { Injectable } from "@angular/core";
import { MoloMoloService } from "../molo-molo/molo-molo.service";
import { QuoteBuyServiceService } from "../quote-buy-service.service";

@Injectable()
export class MoloMoloPaymentStrategyService {
  constructor(
    private quoteBuyServiceService: QuoteBuyServiceService,
    private moloMoloService: MoloMoloService,
    private _dialogService: DialogService,
    private encryptionService: EncryptionService,
    private basicLoaderService: BasicLoaderService,
  ) {}
  processPayment(saveBeforePaymentData: VoyageSaveBeforePaymentDto): void {
    const newData = {
      data: encryptData(saveBeforePaymentData, this.encryptionService),
    };
    console.log("newData", newData);
    this.basicLoaderService.handleBundleLoading(true);
    this.moloMoloService.postMoloMoloSaveBeforePayment(newData).subscribe({
      next: (data) => {
        this.quoteBuyServiceService.isStartPaymentSubmited = false;
        this.basicLoaderService.handleBundleLoading(false);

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
      },
      error: () => {
        this.basicLoaderService.handleBundleLoading(false);
        this.quoteBuyServiceService.isStartPaymentSubmited = false;
      },
    });
  }
}
