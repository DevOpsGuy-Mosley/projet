import { FormateNumbeService } from "&app/@core/services/formte-number.service";
import { CustomerInfos, CustomerShareService } from "&app/@shares";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import { DialogService } from "&app/@shares/services/dialog/dialog.service";
import { ProductCode } from "&app/agent-modules/models";
import {
  QuotesAzVoyageCalcQuoteResp,
  VoyageSaveQuoteDTO,
} from "&app/agent-modules/models/azVoyage.module";
import { AzVoyageService } from "&app/agent-modules/services/az-voyage/az-voyage.service";
import { Component, Input } from "@angular/core";
import { FormGroup } from "@angular/forms";
import { QuoteGetquoteSuccesspopupComponent } from "../../quote-getquote-successpopup/quote-getquote-successpopup.component";

@Component({
  selector: "app-az-voyage-views",
  templateUrl: "./az-voyage-views.component.html",
  styleUrls: ["./az-voyage-views.component.scss"],
})
export class AzVoyageViewsComponent {
  @Input() quoteVoyageForms: FormGroup;
  @Input() customer: CustomerInfos;

  quotesVoyageCalcQuoteRes: QuotesAzVoyageCalcQuoteResp;
  isSubmitedLoading = false;

  constructor(
    private azVoyageService: AzVoyageService,
    public formateNumbeService: FormateNumbeService,
    private basicLoaderService: BasicLoaderService,
    private _dialogService: DialogService,
    private customerShareService: CustomerShareService,
  ) {}

  onAzVoyageViews() {
    this.azVoyageService
      .getQuotesVoyageCalcQuoteRes()
      .subscribe((calcQuoteRes) => {
        this.quotesVoyageCalcQuoteRes = calcQuoteRes;
        this.quoteVoyageForms?.get("quoteVoyageViewFroms")?.patchValue({
          dateArrive: calcQuoteRes?.dateArrive ?? "",
          dateDepart: calcQuoteRes?.dateDepart ?? "",
          dateExpiration: calcQuoteRes?.dateExpiration ?? "",
          dateNaissance: calcQuoteRes?.dateNaissance ?? "",
          dateSuppression: calcQuoteRes?.dateSuppression ?? "",
        });
      });
  }

  trackByGarantie(
    _: unknown,
    item: {
      garantie: string;
    },
  ): string {
    return item.garantie;
  }

  onSubmitVoyageSaveQuote() {
    this.isSubmitedLoading = true;
    this.basicLoaderService.handleBundleLoading(true);

    const newVoyageSaveQuote: VoyageSaveQuoteDTO = {
      quoteData: this.quotesVoyageCalcQuoteRes,
      productCode: ProductCode.ASSUR_VOYAGE,
      email: this.customer.emailID,
      productName: "Assurance-Voyage",
      planName: "Assurance-Voyage",
      planCode: ProductCode.ASSUR_VOYAGE,
    };

    this.azVoyageService.postVoyageSaveQuote(newVoyageSaveQuote).subscribe({
      next: () => {
        this.isSubmitedLoading = false;
        this.basicLoaderService.handleBundleLoading(false);
        this.onQuotationSuccess();
      },
      error: () => {
        this.isSubmitedLoading = false;
        this.basicLoaderService.handleBundleLoading(false);
      },
    });
  }

  onQuotationSuccess() {
    const dialogRef = this._dialogService.showDialog(
      QuoteGetquoteSuccesspopupComponent,
    );

    dialogRef.afterClosed().subscribe((isClosed) => {
      if (isClosed) {
        this.customerShareService.setCustomer({
          emailID: "",
          firstName: "",
          lastName: "",
          phoneNumber: "",
          dateofBirth: "",
        });
      }
    });
  }
}
