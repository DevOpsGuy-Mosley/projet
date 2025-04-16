import { nonZeroAmountValidator } from "&app/@core/utils/forms-validations";
import { TranslationService } from "&app/@core/utils/translation/translation.service";
import { Component, ViewChild } from "@angular/core";
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { MatStepper, MatStepperModule } from "@angular/material/stepper";
import { TranslateModule } from "@ngx-translate/core";
import { CalculationFormComponent } from "./calculation-form/calculation-form.component";
import { SaveQuoteViewsComponent } from "./save-quote-views/save-quote-views.component";
import { HasSucceFullData } from "&app/agent-modules/models";
import { MatButtonModule } from "@angular/material/button";
import { AutoService } from "../../services/auto/auto.service";
import { LocalStorageService } from "&app/@core/services";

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
    MatButtonModule,
  ],
  templateUrl: "./quote.component.html",
  styleUrl: "./quote.component.scss",
})
export class QuoteComponent {
  quoteAutoForms: FormGroup;

  @ViewChild("stepper") myStepper: MatStepper;

  @ViewChild(SaveQuoteViewsComponent)
  saveQuoteViewsComponent: SaveQuoteViewsComponent;

  constructor(
    private fb: FormBuilder,
    private translationService: TranslationService,
    private autoService: AutoService,
    private localStorageService: LocalStorageService,
  ) {
    this.translationService.handleTranslation();
    this.handleQuoteAutoForms();
  }

  aftersubmit(hasSucceFullData: HasSucceFullData) {
    console.log("hasSucceFullData", hasSucceFullData);

    if (hasSucceFullData.isSaved) {
      this.saveQuoteViewsComponent.onView(hasSucceFullData.isAutoCalculate);
      setTimeout(() => {
        this.myStepper.selectedIndex = 1;
        console.log(
          " this.myStepper.selectedIndex",
          this.myStepper.selectedIndex,
        );
      }, 1);
    }
  }

  generateToken() {
    this.autoService.sgciPartnerGenerateToken().subscribe((dataToken) => {
      this.localStorageService.setLocalStorage(
        "partnerAccessToken",
        dataToken.token,
      );
    });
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
