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
import { HasSucceFullData, NewAssistance } from "&app/agent-modules/models";
import { MatButtonModule } from "@angular/material/button";
import { AutoService } from "../../services/auto/auto.service";
import { LocalStorageService } from "&app/@core/services";
import { Router } from "@angular/router";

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
  selectedTypesAssistance: NewAssistance = {
    id: 0,
    indexAA: true,
    assistance: "AVANTAGE",
    montant: 0,
    selectionnable: 1,
    refs: "ASSIST-001",
    mttc: 0,
  };

  @ViewChild("stepper") myStepper: MatStepper;

  @ViewChild(SaveQuoteViewsComponent)
  saveQuoteViewsComponent: SaveQuoteViewsComponent;

  constructor(
    private fb: FormBuilder,
    private translationService: TranslationService,
    private autoService: AutoService,
    private localStorageService: LocalStorageService,
    private router: Router,
  ) {
    this.translationService.handleTranslation();
    this.handleQuoteAutoForms();
  }

  aftersubmit(hasSucceFullData: HasSucceFullData) {
    if (hasSucceFullData.isSaved) {
      this.saveQuoteViewsComponent.onView(hasSucceFullData.isAutoCalculate);
      setTimeout(() => {
        this.myStepper.selectedIndex = 1;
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
        ownershipFormControl: ["No"],
        insuredFormControl: [""],
        genderFormControl: ["Male"],
        employmentFormControl: ["", Validators.required],
        fuelFormControl: ["GASOLINE"],
        taxFormControl: ["", Validators.required],
        firstuseFormControl: ["", Validators.required],
        noseatFormControl: ["", Validators.required],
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
        accdntFormControl: ["NO"],
        vtcAuto: ["NON"],
        toitPanoramique: ["NON"],
        protectionGPS: ["NON"],
        vehicleRegistrationDoc: [""],
      }),

      autoViewquoteForms: this.fb.group({
        garantiesIncluses: [""],
        typesAssistance: [this.selectedTypesAssistance],
      }),
    });
  }

  onBackToLandingPage() {
    this.router.navigate(["/Partners/SGCI/Auto/Offer"]);
  }
}
