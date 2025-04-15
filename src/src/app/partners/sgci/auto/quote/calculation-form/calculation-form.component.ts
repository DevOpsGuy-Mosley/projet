import {
  removeFormControlValidators,
  setFormControlValidators,
} from "&app/@core/utils/forms-validations";
import { newValueValidator } from "&app/@core/utils/forms-validations/quote-new-value";
import { venalValueValidator } from "&app/@core/utils/forms-validations/quote-venal-value-validator";
import { TranslationService } from "&app/@core/utils/translation/translation.service";
import { InfoDialogComponent } from "&app/@shares/components/info-dialog/info-dialog.component";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import {
  HasSucceFullData,
  MotorPower,
  NewAutoQuotationResp,
} from "&app/agent-modules/models";
import { NonlifeQuoteCalcAutoService } from "&app/agent-modules/services/nonlife-quote-calc-auto.service";
import { SGCIAutoCalculateQuote } from "&app/partners/sgci/modules/auto.modules";
import { AutoService } from "&app/partners/sgci/services/auto/auto.service";
import { CommonModule, CurrencyPipe, DatePipe } from "@angular/common";
import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  Output,
} from "@angular/core";
import {
  AbstractControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";

import { MatOptionModule } from "@angular/material/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatDialog } from "@angular/material/dialog";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatRadioModule } from "@angular/material/radio";
import { MatSelectModule } from "@angular/material/select";
import { MatStepperModule } from "@angular/material/stepper";
import { TranslateModule } from "@ngx-translate/core";

@Component({
  selector: "app-calculation-form",
  standalone: true,
  imports: [
    CommonModule,
    MatRadioModule,
    ReactiveFormsModule,
    MatInputModule,
    MatFormFieldModule,
    TranslateModule,
    MatOptionModule,
    MatSelectModule,
    MatDatepickerModule,
    MatButtonModule,
    MatStepperModule,
  ],
  templateUrl: "./calculation-form.component.html",
  styleUrl: "./calculation-form.component.scss",
})
export class CalculationFormComponent implements AfterViewInit {
  @Input() quoteAutoForms: FormGroup;

  @Output() aftersubmit: EventEmitter<HasSucceFullData> =
    new EventEmitter<HasSucceFullData>();

  contractselection: string;

  isSubmitedLoading = false;
  isVtcAuto = false;
  quotationselection = "1";

  minDate = new Date();

  newAutoQuotationResp: NewAutoQuotationResp;

  constructor(
    private currencypipes: CurrencyPipe,
    private translationService: TranslationService,
    public dialog: MatDialog,
    private cdr: ChangeDetectorRef,
    private basicLoaderService: BasicLoaderService,
    private datepipe: DatePipe,
    private autoService: AutoService,
    private QuoteCalcAutoService: NonlifeQuoteCalcAutoService,
  ) {
    this.translationService.handleTranslation();
  }

  ngAfterViewInit() {
    const autoSubscriptionForms = this.quoteAutoForms?.get(
      "autoSubscriptionForms",
    );
    if (!autoSubscriptionForms) return;

    this.initializeAutoSubscriptionForms(autoSubscriptionForms);
    this.subscribeToFormChanges(autoSubscriptionForms);
    this.cdr.detectChanges();
  }

  initializeAutoSubscriptionForms(autoSubscriptionForms: AbstractControl) {
    autoSubscriptionForms.patchValue({ vtcAuto: "NON" });

    const controls = this.getFormControls(autoSubscriptionForms);
    this.handleAutoFormValidation(controls);
  }

  subscribeToFormChanges(autoSubscriptionForms: AbstractControl) {
    this.handleVenalValueValidator();
    autoSubscriptionForms.valueChanges.subscribe(
      (form: { newvalFormControl: string; marktvalFormControl: string }) => {
        this.updateCurrencyField(
          autoSubscriptionForms,
          "newvalFormControl",
          form.newvalFormControl,
        );
        this.updateCurrencyField(
          autoSubscriptionForms,
          "marktvalFormControl",
          form.marktvalFormControl,
        );
      },
    );
  }

  handleVenalValueValidator() {
    this.quoteAutoForms
      ?.get("autoSubscriptionForms")
      ?.get("marktvalFormControl")
      ?.setValidators(
        Validators.compose([Validators.required, venalValueValidator()]),
      );

    this.quoteAutoForms
      ?.get("autoSubscriptionForms")
      ?.get("marktvalFormControl")
      ?.updateValueAndValidity();

    this.quoteAutoForms
      ?.get("autoSubscriptionForms")
      ?.get("newvalFormControl")
      ?.setValidators(
        Validators.compose([Validators.required, newValueValidator()]),
      );

    this.quoteAutoForms
      ?.get("autoSubscriptionForms")
      ?.get("newvalFormControl")
      ?.updateValueAndValidity();
  }

  private updateCurrencyField(
    autoSubscriptionForms: AbstractControl,
    controlName: string,
    value: string,
  ) {
    if (value) {
      const transformedValue = this.currencypipes.transform(
        value.replace(/\D/g, ""),
        "CAD",
        "",
        "1.0-0",
        "fr",
      );

      if (transformedValue !== null) {
        autoSubscriptionForms.patchValue(
          { [controlName]: transformedValue },
          { emitEvent: false },
        );
      }
    }
  }

  onPolicyChange(value: string) {
    this.contractselection = value;
    const autoSubscriptionForms = this.quoteAutoForms?.get(
      "autoSubscriptionForms",
    );
    if (!autoSubscriptionForms) return;

    const controls = this.getFormControls(autoSubscriptionForms);

    if (this.quotationselection === "1") {
      this.toggleValidators(
        controls,
        ["inssinceFormControl", "accdntFormControl"],
        this.contractselection === "Yes",
      );
    }
  }

  getFormControls(
    formGroup: AbstractControl,
  ): Record<string, AbstractControl | null> {
    return {
      fuelFormControl: formGroup?.get("fuelFormControl"),
      taxFormControl: formGroup?.get("taxFormControl"),
      firstuseFormControl: formGroup?.get("firstuseFormControl"),
      noseatFormControl: formGroup?.get("noseatFormControl"),
      newvalFormControl: formGroup?.get("newvalFormControl"),
      marktvalFormControl: formGroup?.get("marktvalFormControl"),
      cubcapFormControl: formGroup?.get("cubcapFormControl"),
      insuredFormControl: formGroup?.get("insuredFormControl"),
      inssinceFormControl: formGroup?.get("inssinceFormControl"),
      accdntFormControl: formGroup?.get("accdntFormControl"),
      vtcAuto: formGroup?.get("vtcAuto"),
      toitPanoramique: formGroup?.get("toitPanoramique"),
      protectionGPS: formGroup?.get("protectionGPS"),
    };
  }

  private toggleValidators(
    controls: Record<string, AbstractControl | null>,
    controlNames: string[],
    shouldAdd: boolean,
  ) {
    if (shouldAdd) {
      setFormControlValidators(controlNames, [Validators.required], controls);
    } else {
      removeFormControlValidators(controlNames, controls);
    }
  }

  onSubmitVTCForm() {
    this.handleInfoDialog("request_for_VTC_contract");
  }

  onChange(value: { value: string }) {
    this.quotationselection = value.value;

    const autoSubscriptionForms = this.quoteAutoForms?.get(
      "autoSubscriptionForms",
    );

    if (!autoSubscriptionForms) return;

    const controls = this.getFormControls(autoSubscriptionForms);

    if (this.quotationselection === "1") {
      this.handleAutoFormValidation(controls);
    } else if (this.quotationselection === "2") {
      this.handleMotoCycleFormValidation(controls);
    }

    autoSubscriptionForms.updateValueAndValidity();
  }

  private updateValidators(
    controls: Record<string, AbstractControl | null>,
    addValidators: string[],
    removeValidators: string[],
  ) {
    setFormControlValidators(addValidators, [Validators.required], controls);
    removeFormControlValidators(removeValidators, controls);
  }

  handleAutoFormValidation(
    controls: Record<string, AbstractControl<any, any>>,
  ) {
    this.updateValidators(
      controls,
      [
        "fuelFormControl",
        "taxFormControl",
        "firstuseFormControl",
        "noseatFormControl",
        "newvalFormControl",
        "marktvalFormControl",
        "vtcAuto",
        "toitPanoramique",
        "protectionGPS",
      ],
      ["cubcapFormControl"],
    );
  }

  handleMotoCycleFormValidation(
    controls: Record<string, AbstractControl<any, any>>,
  ) {
    this.updateValidators(
      controls,
      ["cubcapFormControl"],
      [
        "insuredFormControl",
        "fuelFormControl",
        "taxFormControl",
        "firstuseFormControl",
        "noseatFormControl",
        "newvalFormControl",
        "marktvalFormControl",
        "inssinceFormControl",
        "accdntFormControl",
        "vtcAuto",
        "toitPanoramique",
        "protectionGPS",
      ],
    );
  }

  handleInfoDialog(message: string) {
    this.dialog.open(InfoDialogComponent, {
      width: "35%",
      disableClose: true,
      data: { name: message },
    });
  }

  get ownershipFormControlErrors() {
    const field = this.quoteAutoForms
      ?.get("autoSubscriptionForms")
      ?.get("ownershipFormControl");
    if (field?.errors && (field.touched || field.dirty)) {
      return "form_rhetorical_question";
    }

    return undefined;
  }

  get vtcAutoErrors() {
    const field = this.quoteAutoForms
      ?.get("autoSubscriptionForms")
      ?.get("vtcAuto");
    if (field?.errors && (field.touched || field.dirty)) {
      return "req_field";
    }

    return undefined;
  }

  get insuredFormControlErrors() {
    const field = this.quoteAutoForms
      ?.get("autoSubscriptionForms")
      ?.get("insuredFormControl");
    if (field?.errors && (field.touched || field.dirty)) {
      return "form_rhetorical_question";
    }

    return undefined;
  }

  get inssinceFormControlErrors() {
    const field = this.quoteAutoForms
      ?.get("autoSubscriptionForms")
      ?.get("inssinceFormControl");
    if (field?.errors && (field.touched || field.dirty)) {
      return "req_field";
    }

    return undefined;
  }

  get accdntFormControlErrors() {
    const field = this.quoteAutoForms
      ?.get("autoSubscriptionForms")
      ?.get("accdntFormControl");
    if (field?.errors && (field.touched || field.dirty)) {
      return "form_rhetorical_question";
    }

    return undefined;
  }

  get genderFormControlErrors() {
    const field = this.quoteAutoForms
      ?.get("autoSubscriptionForms")
      ?.get("genderFormControl");
    if (field?.errors && (field.touched || field.dirty)) {
      return "form_gender_warning";
    }

    return undefined;
  }

  get employmentFormControlErrors() {
    const field = this.quoteAutoForms
      ?.get("autoSubscriptionForms")
      ?.get("employmentFormControl");
    if (field?.errors && (field.touched || field.dirty)) {
      return "from_employment_type";
    }

    return undefined;
  }

  get fuelFormControlErrors() {
    const field = this.quoteAutoForms
      ?.get("autoSubscriptionForms")
      ?.get("fuelFormControl");
    if (field?.errors && (field.touched || field.dirty)) {
      return "from_fuel_essence";
    }

    return undefined;
  }

  get taxFormControlErrors() {
    const field = this.quoteAutoForms
      ?.get("autoSubscriptionForms")
      ?.get("taxFormControl");
    if (field?.errors && (field.touched || field.dirty)) {
      return "form_tax_warning";
    }

    return undefined;
  }

  get firstuseFormControlErrors() {
    const field = this.quoteAutoForms
      ?.get("autoSubscriptionForms")
      ?.get("firstuseFormControl");
    if (field?.errors && (field.touched || field.dirty)) {
      return "form_date_warning";
    }

    return undefined;
  }

  get noseatFormControlErrors() {
    const field = this.quoteAutoForms
      ?.get("autoSubscriptionForms")
      ?.get("noseatFormControl");
    if (field?.errors && (field.touched || field.dirty)) {
      return "form_no_seat_warning";
    }

    return undefined;
  }

  get effdateFormControlErrors() {
    const field = this.quoteAutoForms
      ?.get("autoSubscriptionForms")
      ?.get("effdateFormControl");
    if (field?.errors && (field.touched || field.dirty)) {
      return "form_date_warning";
    }

    return undefined;
  }

  get contlengthFormControlErrors() {
    const field = this.quoteAutoForms
      ?.get("autoSubscriptionForms")
      ?.get("contlengthFormControl");
    if (field?.errors && (field.touched || field.dirty)) {
      return "req_field";
    }

    return undefined;
  }

  get newvalFormControlErrors() {
    const field = this.quoteAutoForms
      ?.get("autoSubscriptionForms")
      ?.get("newvalFormControl");
    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["invalidNewValueAmountValue"]) {
        return "newValue_amount_value_errors";
      } else if (field?.errors?.["inValideNumber"]) {
        return "inValide_number_errors";
      } else {
        return "req_field";
      }
    }
    return undefined;
  }

  get marktvalFormControlErrors() {
    const field = this.quoteAutoForms
      ?.get("autoSubscriptionForms")
      ?.get("marktvalFormControl");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["invalidAmountValue"]) {
        return "invalid_amount_value_errors";
      } else if (field?.errors?.["inValideNumber"]) {
        return "inValide_number_errors";
      } else {
        return "req_field";
      }
    }

    return undefined;
  }

  get cubcapFormControlErrors() {
    const field = this.quoteAutoForms
      ?.get("autoSubscriptionForms")
      ?.get("cubcapFormControl");
    if (field?.errors && (field.touched || field.dirty)) {
      return "req_field";
    }

    return undefined;
  }

  get newValueError() {
    const errorValue = this.quoteAutoForms?.get("autoSubscriptionForms")
      .errors?.["invalidNewValueComparedToMarketvalue"];
    return errorValue;
  }

  onVtcAutoChange(value: string) {
    this.isVtcAuto = value === "OUI";
  }

  onSubmit() {
    if (this.quotationselection === "1") {
      this.handleAutoQuoteCalc();
    }
    const hasSucceFullData = { isSaved: true, isAutoCalculate: true };

    this.aftersubmit.emit(hasSucceFullData);
  }

  private formatDate(date: Date, format: string): string {
    return this.datepipe.transform(date, format) || "";
  }
  private setEnergy(formData: {
    fuelFormControl: string;
    taxFormControl: string;
  }): number {
    const { fuelFormControl: energyType, taxFormControl } = formData;
    const selectedTaxIndex = Number(taxFormControl);

    if (!energyType || isNaN(selectedTaxIndex)) {
      console.warn("Invalid fuel or tax input:", formData);
      return 0;
    }

    if (energyType === "FUEL" && selectedTaxIndex === 11) {
      return MotorPower.P12_FUEL;
    }

    if (energyType !== "FUEL" && selectedTaxIndex > 8) {
      return MotorPower.PMG10_GASOLINE;
    }

    return selectedTaxIndex;
  }

  handleAutoQuoteCalc() {
    const formData = this.quoteAutoForms?.get("autoSubscriptionForms").value;

    const autoCalculateQuoteData: SGCIAutoCalculateQuote = {
      partnerClient: this.getPartnerClientInfo(),
      inputsMotor: this.buildInputsMotor(formData),
    };

    this.basicLoaderService.handleBundleLoading(true);
    this.autoService.postSGCIAutoQuoteCalc(autoCalculateQuoteData).subscribe({
      next: (data) => this.handleQuoteSuccess(data),
      error: () => this.handleQuoteError(),
    });
  }

  private getPartnerClientInfo() {
    return {
      email: "Pkouadio@box.africa",
      firstname: "Yao",
      lastname: "Eric",
      phone: "0556890013",
      address: "BP_1234 Abidjan",
      birthdate: "1988-01-01",
    };
  }

  getLegalQuality(autoSubscriptionForms: {
    ownershipFormControl: string;
    insuredFormControl: string;
  }) {
    const { ownershipFormControl } = autoSubscriptionForms;

    return ownershipFormControl === "yes" ? "MORALE" : "PHYSIQUE";
  }

  private buildInputsMotor(
    formData: any,
  ): SGCIAutoCalculateQuote["inputsMotor"] {
    const insured = formData.insuredFormControl === "Yes";
    const contractYes = this.contractselection === "Yes";

    return {
      profession: formData?.employmentFormControl,
      energie: formData?.fuelFormControl,
      puissance: this.setEnergy(formData),
      legalQuality: this.getLegalQuality(formData),
      dmc: this.formatDate(formData?.firstuseFormControl, "dd/MM/yyyy"),
      valeurNeuve: formData?.newvalFormControl.replace(/\D+/g, ""),
      valeurVenale: formData?.marktvalFormControl.replace(/\D+/g, ""),
      nbrePlace: formData?.noseatFormControl,
      typeClient: insured ? "LAST_CUSTOMER" : "NEW_CUSTOMER",
      seniority: insured ? formData.inssinceFormControl : "ZERO_YEAR",
      periodicity: formData?.contlengthFormControl,
      effectiveDate: this.formatDate(
        formData?.effdateFormControl,
        "yyyy-MM-dd",
      ),
      authorClaim: contractYes ? "YES" : "NO",
      email: "Pkouadio@box.africa",
      protectionGPS: formData?.protectionGPS,
      toitPanoramique: formData?.toitPanoramique,
      ipt: "",
      vtc: formData?.vtcAuto,
    };
  }

  private handleQuoteSuccess(data: NewAutoQuotationResp) {
    this.isSubmitedLoading = false;
    this.basicLoaderService.handleBundleLoading(false);
    this.newAutoQuotationResp = data;
    this.QuoteCalcAutoService.setAutoQuoteCalc = data;

    this.aftersubmit.emit({
      isSaved: true,
      isAutoCalculate: true,
    });
  }

  private handleQuoteError() {
    this.isSubmitedLoading = false;
    this.basicLoaderService.handleBundleLoading(false);
  }
}
