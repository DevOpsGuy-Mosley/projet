import { nonZeroAmountValidator } from "&app/@core/utils/forms-validations";
import { TranslationService } from "&app/@core/utils/translation/translation.service";
import { Component } from "@angular/core";
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { MatStepperModule } from "@angular/material/stepper";
import { TranslateModule } from "@ngx-translate/core";
import { CalculationFormComponent } from "./calculation-form/calculation-form.component";
import { SaveQuoteViewsComponent } from "./save-quote-views/save-quote-views.component";

@Component({
  selector: "app-quote",
  standalone: true,
  providers: [TranslationService],
  imports: [
    CalculationFormComponent,
    SaveQuoteViewsComponent,

    MatStepperModule,
    FormsModule,
    ReactiveFormsModule,
    TranslateModule,
  ],
  templateUrl: "./quote.component.html",
  styleUrl: "./quote.component.scss",
})
export class QuoteComponent {
  quoteAutoForms: FormGroup;

  constructor(
    private fb: FormBuilder,
    private translationService: TranslationService,
  ) {
    this.translationService.handleTranslation();
    this.handleQuoteAutoForms();
  }

  handleQuoteAutoForms() {
    this.quoteAutoForms = this.fb.group({
      autoSubscriptionForms: this.fb.group({
        ownershipFormControl: ["", Validators.required],
        insuredFormControl: [""],
        genderFormControl: ["", Validators.required],
        employmentFormControl: ["", Validators.required],
        fuelFormControl: [""],
        taxFormControl: [""],
        firstuseFormControl: [""],
        noseatFormControl: [""],
        effdateFormControl: ["", Validators.required],
        contlengthFormControl: ["", Validators.required],
        newvalFormControl: [
          "",
          [Validators.required, nonZeroAmountValidator()],
        ],
        marktvalFormControl: [
          "",
          [Validators.required, nonZeroAmountValidator()],
        ],
        cubcapFormControl: [""],

        inssinceFormControl: [""],
        accdntFormControl: [""],
        vtcAuto: [""],
        toitPanoramique: [""],
        protectionGPS: [""],
      }),

      autoViewquoteForms: this.fb.group({
        garantiesIncluses: [""],
      }),
    });
  }
}
