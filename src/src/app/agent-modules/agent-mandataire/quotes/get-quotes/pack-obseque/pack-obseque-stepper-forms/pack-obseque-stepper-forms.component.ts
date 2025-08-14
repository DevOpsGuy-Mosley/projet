import { Component, ViewChild, OnInit } from "@angular/core";
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatStepper, MatStepperModule } from "@angular/material/stepper";
import { QuotePackObsequeCalculeFormsComponent } from "../quote-pack-obseque-calcule-forms/quote-pack-obseque-calcule-forms.component";
import { QuotePackObsequeViewsComponent } from "../quote-pack-obseque-views/quote-pack-obseque-views.component";
import {
  QuoteCalculeFormsData,
  QuotePackObsequeFormsSteperForms,
} from "&app/agent-modules/models/pack-obseque.module";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { TranslationService } from "&app/@core/utils";
import { PACK_OBSEQUE_OPTIONS } from "&app/@shares/constants/molo-molo";
import { TranslateModule } from "@ngx-translate/core";

@Component({
  selector: "app-pack-obseque-stepper-forms",
  standalone: true,
  imports: [
    MatStepperModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    TranslateModule,
    QuotePackObsequeCalculeFormsComponent,
    QuotePackObsequeViewsComponent,
  ],
  templateUrl: "./pack-obseque-stepper-forms.component.html",
  styleUrl: "./pack-obseque-stepper-forms.component.scss",
})
export class PackObsequeStepperFormsComponent implements OnInit {
  quotePackObsequeForms: FormGroup<QuotePackObsequeFormsSteperForms>;
  maxiDate: Date = new Date();
  @ViewChild("stepper") myStepper: MatStepper;

  @ViewChild(QuotePackObsequeViewsComponent)
  quotePackObsequeViewsComponent: QuotePackObsequeViewsComponent;

  constructor(
    private fb: FormBuilder,
    private translationService: TranslationService,
    private validateDateOfBirthService: ValidateDateOfBirthService,
  ) {}
  ngOnInit(): void {
    this.translationService.handleTranslation();
    this.handleQuotePackObsequeForms();
  }

  handleQuotePackObsequeForms() {
    this.quotePackObsequeForms = this.fb.group({
      quoteCalculeForms: this.fb.group({
        periodicity: ["", Validators.required],
        dateOfBirthInsured: [
          new Date(this.validateDateOfBirthService.dateOfBirthMaxAsDAte()),
          Validators.required,
        ],
        dateEffect: [new Date(), Validators.required],
        insuredpersonsNumber: [0, Validators.required],
        dateOfBirthSpouse: [
          new Date(this.validateDateOfBirthService.dateOfBirthMaxAsDAte()),
        ],
        hasAddSpouse: ["NON", Validators.required],
      }),
      quoteSaveForms: this.fb.group({
        formulaOption: [PACK_OBSEQUE_OPTIONS[1], Validators.required],
      }),
    });
  }

  handleAfterCalculate(quoteCalcule: QuoteCalculeFormsData) {
    console.log("Calculated Data:", quoteCalcule);
    // Handle the calculated data as needed
    if (quoteCalcule) {
      this.quotePackObsequeViewsComponent.handledQuoteInfo(quoteCalcule);
      setTimeout(() => {
        this.myStepper.selectedIndex = 1;
      }, 1);
    }
  }
}
