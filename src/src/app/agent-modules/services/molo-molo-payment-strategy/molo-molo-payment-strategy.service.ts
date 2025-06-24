import { EncryptionService } from "&app/@core/services/encryption/encryption.service";
import { encryptData } from "&app/@core/utils/encryptData";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import { VoyageSaveBeforePaymentDto } from "&app/agent-modules/models/azVoyage.module";
import { Injectable } from "@angular/core";
import { MoloMoloService } from "../molo-molo/molo-molo.service";
import { QuoteBuyServiceService } from "../quote-buy-service.service";
import { PaymentProcessModalesComponent } from "&app/@shares/components/payment-process-modales/payment-process-modales.component";
import { SaveBeforePaymentResponse } from "&app/agent-modules/models/molo-molo.module";
import { MatDialog } from "@angular/material/dialog";
import { SUBSCRIPTION_PRODUCT_TYPE } from "&app/agent-modules/models";

@Injectable()
export class MoloMoloPaymentStrategyService {
  constructor(
    private quoteBuyServiceService: QuoteBuyServiceService,
    private moloMoloService: MoloMoloService,
    private readonly dialog: MatDialog,
    private encryptionService: EncryptionService,
    private basicLoaderService: BasicLoaderService,
  ) {}
  processPayment(saveBeforePaymentData: VoyageSaveBeforePaymentDto): void {
    console.log("saveBeforePaymentData ===>>", saveBeforePaymentData);
    const newData = {
      data: encryptData(saveBeforePaymentData, this.encryptionService),
    };
    console.log("newData ===>>", newData);
    this.basicLoaderService.handleBundleLoading(true);
    this.moloMoloService.postMoloMoloSaveBeforePayment(newData).subscribe({
      next: (data) => {
        this.quoteBuyServiceService.isStartPaymentSubmited = false;
        this.basicLoaderService.handleBundleLoading(false);
        console.log(
          "sycapayPaymentValueFrmForms ==>>",
          this.quoteBuyServiceService.sycapayPaymentValueFrmForms,
        );

        const sycapayPaymentValue =
          this.quoteBuyServiceService.sycapayPaymentValueFrmForms;

        const { details } = data as SaveBeforePaymentResponse;

        const formValues = {
          paymentForms: {
            paymentNumber: sycapayPaymentValue.telephone,
            subscriptionForms: `${sycapayPaymentValue.firstname} ${sycapayPaymentValue.lastname}`,
          },
        };
        const paymentProcessData = {
          formValues,
          premiumTotalPayer: Number(sycapayPaymentValue.totamt),
          numeroCotation: sycapayPaymentValue.numeroCotation,
          productType: SUBSCRIPTION_PRODUCT_TYPE.MOLO_MOLO,
          response: details,
          comPayer: sycapayPaymentValue.comPayer,
          quoteId: sycapayPaymentValue.quoteId,
          customerID: sycapayPaymentValue.customerID,
          paymentmethodeData: sycapayPaymentValue.paymentData,
        };

        console.log("molo-molo paymentProcessData", paymentProcessData);

        const dialogRef = this.dialog.open(PaymentProcessModalesComponent, {
          data: paymentProcessData,
          width: "35%",
          disableClose: true,
        });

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
