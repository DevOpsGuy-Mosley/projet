import { FormateNumbeService } from "&app/@core/services/formte-number.service";
import { actualAgeCalculation } from "&app/@core/utils/age-calculation";
import {
  MoloMoloQuoteCalculeFormsData,
  QuoteMoloMoloFormsSteperForms,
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

  constructor(public formateNumbeService: FormateNumbeService) {}

  getQuotesCalcQuoteRes() {
    this.moloMoloQuoteCalculeForms = this.quoteMoloMoloForms?.get(
      "moloMoloQuoteCalculeForms",
    )?.value;

    const insuredDateOfBirth = new Date(
      this.moloMoloQuoteCalculeForms?.insuredDateOfBirth,
    );

    this.insuranceAgent = actualAgeCalculation(
      insuredDateOfBirth ?? new Date(),
    );
    console.log("insuranceAgent", this.insuranceAgent);
  }

  onSubmitSaveQuote() {
    this.isSubmitedLoading = true;
    console.log("quoteMoloMoloForms", this.quoteMoloMoloForms.value);
  }
}
