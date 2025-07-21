import { FormateNumbeService } from "&app/@core/services/formte-number.service";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";

import {
  MoloMoloOption,
  MoloMoloQuoteCalculeFormsData,
  PeriodicityLife,
  QuoteMoloMoloFormsSteperForms,
  MoloMoloQuoteData,
  EvolutionContrat,
} from "&app/agent-modules/models/molo-molo.module";
import { MoloMoloService } from "&app/agent-modules/services/molo-molo/molo-molo.service";
import { Component, Input } from "@angular/core";
import { FormGroup } from "@angular/forms";
import {
  ProductCode,
  ProductName,
} from "&app/agent-modules/models/products.model";
import { UserService } from "&app/@core/services/user-service";
import { Router } from "@angular/router";
import { CONTRAT_EVOLUTION_TABLE_COLUNMS } from "&app/@shares/constants/molo-molo";
import { changeDateSeparator } from "&app/@core/utils/format-date";
import { DatePipe } from "@angular/common";

@Component({
  selector: "app-quote-save-view",
  templateUrl: "./quote-save-view.component.html",
  styleUrl: "./quote-save-view.component.scss",
})
export class QuoteSaveViewComponent {
  @Input() quoteMoloMoloForms: FormGroup<QuoteMoloMoloFormsSteperForms>;

  moloMoloQuoteCalculeForms: MoloMoloQuoteCalculeFormsData;
  insuranceAgent: number;

  isSubmitedLoading = false;
  quotesMoloMoloCalculateQuote: MoloMoloQuoteData;
  colunms = CONTRAT_EVOLUTION_TABLE_COLUNMS;
  tableData: EvolutionContrat[];

  finCarence: string;
  effectiveDate: string;
  constructor(
    public formateNumbeService: FormateNumbeService,
    private moloMoloService: MoloMoloService,
    private basicLoaderService: BasicLoaderService,
    private userService: UserService,
    private router: Router,
    private datepipe: DatePipe,
  ) {}

  getQuotesCalcQuoteRes(calculateData: MoloMoloQuoteData) {
    this.moloMoloQuoteCalculeForms = this.quoteMoloMoloForms?.get(
      "moloMoloQuoteCalculeForms",
    )?.value;

    this.quotesMoloMoloCalculateQuote = calculateData;
    this.tableData = this.quotesMoloMoloCalculateQuote.evolutionContrat;

    const endContractTime = this.formatDateForSubmission(
      new Date(this.quotesMoloMoloCalculateQuote.finCarence),
    );
    this.effectiveDate = this.formatDateForSubmission(
      new Date(this.quotesMoloMoloCalculateQuote.effectiveDate),
    );
    this.finCarence = endContractTime;
  }

  private formatDateForSubmission(date: Date | string): string {
    return changeDateSeparator(date, this.datepipe, "dd/MM/YYYY");
  }

  formatPeriodicity(value: number): string {
    const periodicityMap: Record<number, string> = {
      [PeriodicityLife.WEEKLY]: "WEEKLY",
      [PeriodicityLife.MONTHLY]: "MONTHLY",
      [PeriodicityLife.QUARTERLY]: "QUARTERLY",
      [PeriodicityLife.BIANNUAL]: "SEMI_ANNUAL",
      [PeriodicityLife.YEARLY]: "ANNUAL",
    };

    return periodicityMap[value] || "";
  }

  quotationOptions(value: number): string {
    const periodicityMap: Record<number, string> = {
      [MoloMoloOption.Standard]: "Standard",
      [MoloMoloOption.Medium]: "Medium",
      [MoloMoloOption.VIP]: "VIP",
      [MoloMoloOption.VVIP]: "VVIP",
    };

    return periodicityMap[value] || "";
  }

  getAgentMail() {
    const currentUser = this.userService.getUserInfos();

    return currentUser.nameid ?? "";
  }

  handlerowStyle(product: any): any {
    return product.annee % 2 === 0 ? { background: " #F6F6F6" } : {};
  }

  onSubmitSaveQuote() {
    this.isSubmitedLoading = true;

    const formulas = this.quotationOptions(
      this.quotesMoloMoloCalculateQuote?.option,
    );

    const data = {
      productCode: ProductCode.MOLO_MOLO,
      email: this.getAgentMail(),
      productName: ProductName.MOLO_MOLO,
      planName: `${ProductName.MOLO_MOLO} ${formulas}`,
      planCode: ProductCode.MOLO_MOLO,
      quoteData: this.quotesMoloMoloCalculateQuote,
    };
    this.basicLoaderService.handleBundleLoading(true);
    this.moloMoloService.postQuotesSaveQuote(data).subscribe({
      next: (res: any) => {
        this.isSubmitedLoading = false;
        this.basicLoaderService.handleBundleLoading(false);
        this.router.navigate([
          `/Mandataire/Quotes/GetQuote/quote-getquote-molo-molo/SubscriptionMoloMolo/${res.quoteID}`,
        ]);
      },
      error: () => {
        this.isSubmitedLoading = false;
        this.basicLoaderService.handleBundleLoading(false);
      },
    });
  }
}
