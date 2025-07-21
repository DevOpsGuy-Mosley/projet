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
  Inject,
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
import { MatChipsModule } from "@angular/material/chips";

import {
  DateAdapter,
  MAT_DATE_LOCALE,
  MatOptionModule,
} from "@angular/material/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatDialog } from "@angular/material/dialog";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { MatRadioModule } from "@angular/material/radio";
import { MatSelectModule } from "@angular/material/select";
import { MatStepperModule } from "@angular/material/stepper";
import { MatToolbarModule } from "@angular/material/toolbar";
import { TranslateModule } from "@ngx-translate/core";
import {
  MatSlideToggleChange,
  MatSlideToggleModule,
} from "@angular/material/slide-toggle";
import { SgciAuthService } from "&app/partners/sgci/services/sgci-auth/sgci-auth.service";
import { PartnerCustomerProfile } from "&app/partners/sgci/modules/auth.module";
import { Files } from "&app/agent-modules/models/subscriptionDS";
import { uploadFileByAsync } from "&app/@core/utils/upload-file";
import {
  OcrDataType,
  OcrDataVehicleRegistrationDoc,
} from "&app/@shares/models/ocr.model";
import { OcrService } from "&app/@core/services/ocr/ocr.service";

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
    MatToolbarModule,
    MatIconModule,
    MatChipsModule,
    MatSlideToggleModule,
  ],
  providers: [{ provide: MAT_DATE_LOCALE, useValue: "fr" }],
  templateUrl: "./calculation-form.component.html",
  styleUrl: "./calculation-form.component.scss",
})
export class CalculationFormComponent implements AfterViewInit {
  @Input() quoteAutoForms: FormGroup;

  @Output() aftersubmit: EventEmitter<HasSucceFullData> =
    new EventEmitter<HasSucceFullData>();

  contractselection: string;
  checked = true;
  isSubmitedLoading = false;
  isCompanyOwned = false;
  isNocompanyOwned = false;
  isEssence = false;
  isGasoline = false;
  isVtcAuto = false;
  hasToitPanoramique = false;
  hasGPSProtection = false;
  isPolicy = false;
  isNoPolicy = false;
  isGenderMale = false;
  hasAccdnt = false;
  hasNoAccdnt = false;
  isGenderFemale = false;
  quotationselection = "1";
  scanVehicleRegistrationDoc = "Scanner la carte grise";
  minDate = new Date();

  newAutoQuotationResp: NewAutoQuotationResp;
  partnerCustomerProfile: PartnerCustomerProfile;
  filesUpload: Files;

  constructor(
    private currencypipes: CurrencyPipe,
    private translationService: TranslationService,
    public dialog: MatDialog,
    private cdr: ChangeDetectorRef,
    private basicLoaderService: BasicLoaderService,
    private datepipe: DatePipe,
    private dateAdapter: DateAdapter<Date>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
    private autoService: AutoService,
    private sgciAuthService: SgciAuthService,
    private QuoteCalcAutoService: NonlifeQuoteCalcAutoService,
    private ocrService: OcrService,
  ) {
    this.translationService.handleTranslation();
    this._locale = "fr";
    this.dateAdapter.setLocale(this._locale);
  }

  ngAfterViewInit() {
    this.partnerCustomerProfile =
      this.sgciAuthService.getPartnerCustomerProfile();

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
    this.isPolicy = value === "Yes";
    this.isNoPolicy = value === "No";
    this.quoteAutoForms?.get("autoSubscriptionForms").patchValue({
      insuredFormControl: value,
    });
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

  async handleDownloadVehicleRegistrationDoc(event: Event) {
    try {
      const tempfiles: Files = await uploadFileByAsync(event);
      this.scanVehicleRegistrationDoc = tempfiles.name;
      tempfiles.content = tempfiles.content.split(",")[1];
      const ocrData = {
        customerID: 25408,
        emailID: this.partnerCustomerProfile?.emailclient,
        filesUpload: tempfiles,
        ocrDataType: OcrDataType.CARTE_GRISE_AUTO,
      };

      this.filesUpload = tempfiles;
      this.ocrService
        .postOcrData<OcrDataVehicleRegistrationDoc>(ocrData)
        .subscribe({
          next: (response) => {
            this.updateFormsData(response);
          },
          error: (err) => {
            console.log("ocrData err", err);
          },
        });
    } catch (err) {
      console.error("File upload failed:", err);
    }
  }

  updateFormsData(
    ocrDataVehicleRegistrationDoc: OcrDataVehicleRegistrationDoc,
  ): void {
    const ocr = ocrDataVehicleRegistrationDoc.ocrDatas;
    const vehiculeOcrData = {
      ...ocr,
      filesUpload: this.filesUpload,
    };

    this.ocrService.registrationDocumentSuject.next(vehiculeOcrData);
    this.isEssence = ocr.fuelType.includes("ESSENCE");
    this.isGasoline = ocr.fuelType.includes("GASOLINE");

    let fuelType = "";
    if (this.isEssence) {
      fuelType = "FUEL";
    } else if (this.isGasoline) {
      fuelType = "GASOLINE";
    }

    this.quoteAutoForms?.get("autoSubscriptionForms")?.patchValue({
      fuelFormControl: fuelType,
      taxFormControl: ocr.enginePower ?? "",
      firstuseFormControl: ocr.firstIssueDate ?? "",
      noseatFormControl: ocr.numberOfSeats ?? "",
    });
  }

  handleDriverType(value: string) {
    this.isCompanyOwned = value === "Yes";
    this.isNocompanyOwned = value === "No";
    this.quoteAutoForms?.get("autoSubscriptionForms").patchValue({
      ownershipFormControl: value,
    });
  }

  onGenderChange(value: string) {
    this.isGenderMale = value === "Male";
    this.isGenderFemale = value === "Female";

    this.quoteAutoForms?.get("autoSubscriptionForms").patchValue({
      genderFormControl: value,
    });
  }

  handleEnergie(value: string) {
    this.isEssence = value === "FUEL";
    this.isGasoline = value === "GASOLINE";

    this.quoteAutoForms?.get("autoSubscriptionForms").patchValue({
      fuelFormControl: value,
    });
  }

  onChangeHasGPSProtection(event: MatSlideToggleChange) {
    this.hasGPSProtection = event.checked;
    const value = this.hasGPSProtection ? "OUI" : "NON";

    this.quoteAutoForms?.get("autoSubscriptionForms").patchValue({
      protectionGPS: value,
    });
  }

  onChangeToitPanoramique(event: MatSlideToggleChange) {
    this.hasToitPanoramique = event.checked;
    const value = this.hasToitPanoramique ? "OUI" : "NON";

    this.quoteAutoForms?.get("autoSubscriptionForms").patchValue({
      toitPanoramique: value,
    });
  }

  onChangeVtcAuto(event: MatSlideToggleChange) {
    this.isVtcAuto = event.checked;

    const value = this.isVtcAuto ? "OUI" : "NON";
    this.quoteAutoForms?.get("autoSubscriptionForms").patchValue({
      vtcAuto: value,
    });
  }

  onHasAccdntChange(value: string) {
    this.hasAccdnt = value === "YES";
    this.hasNoAccdnt = value === "NO";
    this.quoteAutoForms?.get("autoSubscriptionForms").patchValue({
      accdntFormControl: value,
    });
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

    autoSubscriptionForms.updateValueAndValidity();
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
      email: this.partnerCustomerProfile?.emailclient,
      firstname: this.partnerCustomerProfile?.nameclient,
      lastname: this.partnerCustomerProfile?.nameclient,
      phone: this.partnerCustomerProfile?.phoneclient,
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
    console.log("Quote data:", data);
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
