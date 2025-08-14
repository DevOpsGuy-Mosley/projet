import { DatePipeTransformService } from "&app/@core/services/datePipe-transform-service";
import { FormateNumbeService } from "&app/@core/services/formte-number.service";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { PACK_OBSEQUE_OPTIONS } from "&app/@shares/constants/molo-molo";
import {
  QuoteCalcule,
  QuoteCalculeFormsData,
  QuoteOption,
  QuotePackObsequeFormsSteperForms,
} from "&app/agent-modules/models/pack-obseque.module";
import { CommonModule } from "@angular/common";
import { Component, Input } from "@angular/core";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";
import { MatRadioModule } from "@angular/material/radio";
import { MatStepperModule } from "@angular/material/stepper";
import { Router } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";

@Component({
  selector: "app-quote-pack-obseque-views",
  standalone: true,
  imports: [
    TranslateModule,
    CommonModule,
    ReactiveFormsModule,
    MatRadioModule,
    MatStepperModule,
  ],
  templateUrl: "./quote-pack-obseque-views.component.html",
  styleUrl: "./quote-pack-obseque-views.component.scss",
})
export class QuotePackObsequeViewsComponent {
  @Input() quotePackObsequeForms: FormGroup<QuotePackObsequeFormsSteperForms>;

  selectedOption = 2;

  options = PACK_OBSEQUE_OPTIONS;

  quoteCalcule: QuoteCalcule;
  quoteID: string = "4782";

  constructor(
    public formateNumbeService: FormateNumbeService,
    private validateDateOfBirthService: ValidateDateOfBirthService,
    private datePipeTransformService: DatePipeTransformService,
    private router: Router,
  ) {}

  handledQuoteInfo(quoteCalculeForms: QuoteCalculeFormsData) {
    this.quoteCalcule = {
      periodicity: quoteCalculeForms?.periodicity,
      dateOfBirthInsured: this.validateDateOfBirthService.getAge(
        quoteCalculeForms?.dateOfBirthInsured,
      ),
      dateEffect: this.datePipeTransformService.dateTransfom(
        quoteCalculeForms?.dateEffect,
        "dd/MM/YYYY",
      ),
      insuredpersonsNumber: quoteCalculeForms?.insuredpersonsNumber,
      dateOfBirthSpouse: this.validateDateOfBirthService.getAge(
        quoteCalculeForms?.dateOfBirthSpouse,
      ),
      hasAddSpouse: quoteCalculeForms?.hasAddSpouse,
    };
  }

  onOptionSelected(option: QuoteOption) {
    this.selectedOption = option.value;
  }

  onSubmitSaveQuote() {
    const quoteData = this.quotePackObsequeForms.get("quoteSaveForms")?.value;
    console.log("Quote Data to Save:", quoteData);
    // Here you would typically call a service to save the quote data
    this.router.navigate([
      `/Mandataire/Quotes/GetQuote/quote-getquote-pack-obseque/SubscriptionPackObseque/${this.quoteID}`,
    ]);
  }
}
