import { FormateNumbeService } from "&app/@core/services/formte-number.service";
import {
  MoloMoloQuoteCalculeFormsData,
  QuoteMoloMoloFormsSteperForms,
  QuotesMoloMoloCalculateQuote,
} from "&app/agent-modules/models/molo-molo.module";
import { Component, Input } from "@angular/core";
import { FormGroup } from "@angular/forms";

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
  quotesMoloMoloCalculateQuote: QuotesMoloMoloCalculateQuote;

  constructor(public formateNumbeService: FormateNumbeService) {}

  getQuotesCalcQuoteRes(calculateData: QuotesMoloMoloCalculateQuote) {
    this.moloMoloQuoteCalculeForms = this.quoteMoloMoloForms?.get(
      "moloMoloQuoteCalculeForms",
    )?.value;

    console.log("moloMoloQuoteCalculeForms", this.moloMoloQuoteCalculeForms);
    console.log("calculateData", calculateData);
    this.quotesMoloMoloCalculateQuote = calculateData;
  }

  onSubmitSaveQuote() {
    this.isSubmitedLoading = true;
    console.log("quoteMoloMoloForms", this.quoteMoloMoloForms.value);
  }
}
