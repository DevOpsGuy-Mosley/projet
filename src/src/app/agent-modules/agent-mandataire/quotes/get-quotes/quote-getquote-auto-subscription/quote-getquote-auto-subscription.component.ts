import {
  EquivalentMotor,
  AssistanceMotor,
  MotorAccessory,
  WarrantyMotor,
  FormulesMotor,
  OfferMotor,
  InfoQuotationMotor,
  MotorType,
  UnderwriterMotor,
  InputsMotorcycle,
  CalcInputsMotorcycle,
  DevisMotorcycle,
  Motorcyclequotation,
  MotorPower,
  AutoSubscriptionForms,
  HasSucceFullData,
  NewAutoQuoteCalcMotorDto,
  NewAutoQuoteInputsMotor,
  NewAutoQuotationResp,
} from "&app/agent-modules/models/NonLifeQuoteDs";
import { PeriodicityNonLife } from "&app/agent-modules/models/subscriptionDS";
import { NonlifeQuoteCalcAutoService } from "&app/agent-modules/services/nonlife-quote-calc-auto.service";
import { CurrencyPipe, DatePipe } from "@angular/common";
import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Inject,
  Input,
  Output,
} from "@angular/core";
import { AbstractControl, FormGroup, Validators } from "@angular/forms";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
import { EditLeadToCustomerComponent } from "../edit-lead-to-customer/edit-lead-to-customer.component";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { CustomerInfos } from "&app/@shares";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import { CotationMotorcycleDto } from "&app/agent-modules/agent-sales/models/chap-chap.model";
import { DialogService } from "&app/@shares/services/dialog/dialog.service";
import { MatDialog } from "@angular/material/dialog";
import {
  removeFormControlValidators,
  setFormControlValidators,
} from "&app/@core/utils/forms-validations";
import { InfoDialogComponent } from "&app/@shares/components/info-dialog/info-dialog.component";
import { venalValueValidator } from "&app/@core/utils/forms-validations/quote-venal-value-validator";
import {
  isnNewValueComparedToMarketvalueValidator,
  newValueValidator,
} from "&app/@core/utils/forms-validations/quote-new-value";

@Component({
  selector: "app-quote-getquote-auto-subscription",
  templateUrl: "./quote-getquote-auto-subscription.component.html",
  styleUrls: ["./quote-getquote-auto-subscription.component.scss"],
})
export class QuoteGetquoteAutoSubscriptionComponent implements AfterViewInit {
  @Output()
  inputChanged: EventEmitter<boolean> = new EventEmitter<boolean>();
  @Output() aftersubmit: EventEmitter<HasSucceFullData> =
    new EventEmitter<HasSucceFullData>();

  @Input() customer: CustomerInfos;
  @Input() quoteAutoForms: FormGroup;
  minDate = new Date();

  quotationselection = "1";
  insuranceselection: string;
  contractselection: string;
  hideRequired = true;
  iselectedTaxidex = 0;

  inputsMotor: NewAutoQuoteInputsMotor = {
    legalQuality: "",
    profession: "",
    energie: "",
    puissance: 0,
    nbrePlace: 0,
    dmc: "",
    valeurNeuve: 0,
    valeurVenale: 0,
    typeClient: "",
    seniority: "",
    periodicity: "",
    effectiveDate: "",
    authorClaim: "",
    email: "",
    vtc: "",
    toitPanoramique: "",
    protectionGPS: "",
  };

  newAutoQuoteCalcMotorReq: NewAutoQuoteCalcMotorDto = this.inputsMotor;
  newAutoQuotationResp: NewAutoQuotationResp;

  equivalentMotor: EquivalentMotor = {
    id: 0,
    indexVE: false,
    libelle: "",
    amount: 0,
    selectable: 0,
    refs: "",
    mttc: 0,
    mtax: 0,
  };
  assistanceMotor: AssistanceMotor = {
    id: 0,
    indexAA: false,
    assistance: "",
    montant: 0,
    selectionnable: 0,
    refs: "",
    mttc: 0,
    mtax: 0,
  };
  motorAccessory: MotorAccessory = {
    from: "",
    begin: 0,
    end: 0,
    fees: 0,
  };
  warrantyMotor: WarrantyMotor = {
    id: 0,
    garantie: "",
    montant: 0,
    obligatoire: 0,
    indexGarOP: false,
    refs: "",
    mttc: 0,
    mtax: 0,
  };

  formulesMotor: FormulesMotor = {
    positionId: 0,
    formula: "",
    premiumAnnualHT: 0,
    feesAccessory: 0,
    contributingAccessory: 0,
    taxes: 0,
    totalPremium: 0,
    amountFGA: 0,
    amountCEDEAO: 0,
    premiumTotalPayer: 0,
    primeRC: 0,
    soucrivableId: 0,
    soucrivable: "",
    garanties: [],
    assistance: [],
    vehiculeOption: [],
  };
  offerMotor: OfferMotor = {
    formules: [],
  };
  infoQuotationMotor: InfoQuotationMotor = {
    profession: "",
    motorPower: "",
    energy: "",
    dmc: "",
    valeurNeuve: 0,
    valeurVenale: 0,
    numberSeats: "",
    bonus: "",
    redComm: "",
    periodicity: PeriodicityNonLife.MONTHLY,
    motorType: MotorType.PHYSIQUE,
    categorie: "",
    nbrFormule: "",
    cotationNumber: "",
  };
  underwriterMotor: UnderwriterMotor = {
    periodicity: PeriodicityNonLife.MONTHLY,
    annexeQuotationMotor: this.infoQuotationMotor,
    offer: this.offerMotor,
    accessory: [],
    garantie2roues: [],
  };
  inputsMotorcycle: InputsMotorcycle = {
    profession: "",
    cylinder: "",
    typeClient: "",
    periodicity: 0,
    seniority: "",
    effectiveDate: "",
    authorClaim: "",
  };
  calcInputsMotorcycle: CalcInputsMotorcycle = {
    customerEmail: "",
    inputsMotorcycle: this.inputsMotorcycle,
  };
  devisMotorcycle: DevisMotorcycle = {
    bonus: "",
    cylinder: "",
    profession: "",
    redComm: "",
  };
  motorcyclequotation: Motorcyclequotation = {
    garantie2roues: [],
    annexeQuotationMotorcycle: this.devisMotorcycle,
    formula: "",
    typeClient: "",
    premiumAnnualHT: 0,
    feesAccessory: 0,
    contributingAccessory: 0,
    taxes: 0,
    totalPremium: 0,
    amountFGA: 0,
    premiumTotalPayer: 0,
    cotationNumber: "",
    nombreMois: "",
    primeRC: 0,
    periodicity: 0,
  };

  cotationMotorcycleData: CotationMotorcycleDto = {
    customerEmail: "",
    inputsMotorcycle: {
      profession: "",
      cylinder: "",
      typeClient: "",
      periodicity: "",
      seniority: "",
      effectiveDate: "",
      authorClaim: "",
      email: "",
    },
    inputsChapChapMotorCycle: {
      cylinder: "",
      periodicity: "",
      effectiveDate: "",
      identifiant: "",
      nomProprietaire: "",
      prenomsProprietaire: "",
      telephone: "",
      marque: "",
      modele: "",
      emailAgent: "",
    },
  };

  isSubmitedLoading = false;
  isVtcAuto = false;

  constructor(
    private currencypipes: CurrencyPipe,
    private datepipe: DatePipe,
    private QuoteCalcAutoService: NonlifeQuoteCalcAutoService,
    private dateAdapter: DateAdapter<Date>,
    private customerServiceService: CustomerServiceService,
    private basicLoaderService: BasicLoaderService,
    public dialog: MatDialog,
    private _adapter: DateAdapter<any>,
    private quoteServiceService: QuoteServiceService,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
    private _dialogService: DialogService,
    private cdr: ChangeDetectorRef,
  ) {
    this.dateAdapter.setLocale("en-GB");
    this._locale = "fr";
    this._adapter.setLocale(this._locale);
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

  onInsuranceChange(value: string) {
    this.insuranceselection = value;
    const autoSubscriptionForms = this.quoteAutoForms?.get(
      "autoSubscriptionForms",
    );
    if (!autoSubscriptionForms) return;

    const controls = this.getFormControls(autoSubscriptionForms);

    if (this.quotationselection === "2") {
      this.toggleValidators(
        controls,
        ["inssinceFormControl", "accdntFormControl"],
        this.insuranceselection === "Yes",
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

  private updateValidators(
    controls: Record<string, AbstractControl | null>,
    addValidators: string[],
    removeValidators: string[],
  ) {
    setFormControlValidators(addValidators, [Validators.required], controls);
    removeFormControlValidators(removeValidators, controls);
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

  async onSubmit() {
    const { autoSubscriptionForms } = this.quoteAutoForms.value;
    const marktvalFormControl =
      autoSubscriptionForms.marktvalFormControl.replace(
        /[\s\u202F\u00A0]/g,
        "",
      );

    const newvalFormControlValue =
      autoSubscriptionForms.newvalFormControl.replace(/[\s\u202F\u00A0]/g, "");

    if (
      isnNewValueComparedToMarketvalueValidator(
        newvalFormControlValue,
        marktvalFormControl,
      )
    ) {
      this.handleInfoDialog(
        "new_value_compared_to_market_value__alidator_message",
      );
    } else {
      this.isSubmitedLoading = true;
      this.inputsMotor.vtc = autoSubscriptionForms.vtcAuto;
      this.inputsMotor.protectionGPS = autoSubscriptionForms.protectionGPS;
      this.inputsMotor.toitPanoramique = autoSubscriptionForms.toitPanoramique;

      this.setProfession(
        autoSubscriptionForms.ownershipFormControl,
        autoSubscriptionForms.employmentFormControl,
      );
      this.setClientType(autoSubscriptionForms);
      this.setEnergyDetails(autoSubscriptionForms);
      this.setLegalQuality(autoSubscriptionForms);
      this.setAdditionalDetails(autoSubscriptionForms);
      this.checkCustomerEmailValidators();
    }
  }

  onSubmitVTCForm() {
    this.handleInfoDialog("request_for_VTC_contract");
  }

  handleInfoDialog(message: string) {
    this.dialog.open(InfoDialogComponent, {
      width: "35%",
      disableClose: true,
      data: { name: message },
    });
  }

  setProfession(ownership: string, employment: string) {
    const profession = ownership === "Yes" ? "COMPANY" : employment;
    this.inputsMotor.profession = profession;
  }

  setClientType(autoSubscriptionForms: {
    insuredFormControl: "Yes" | "No";
    inssinceFormControl: string;
  }) {
    const clientType =
      autoSubscriptionForms.insuredFormControl === "Yes"
        ? "LAST_CUSTOMER"
        : "NEW_CUSTOMER";

    const customerSince =
      autoSubscriptionForms.insuredFormControl === "Yes"
        ? autoSubscriptionForms.inssinceFormControl
        : "ZERO_YEAR";

    this.updateClientDetails(clientType, customerSince);
  }

  updateClientDetails(typeClient: string, seniority: string) {
    this.inputsMotor.typeClient = typeClient;
    this.inputsMotor.seniority = seniority;
    this.calcInputsMotorcycle.inputsMotorcycle.typeClient = typeClient;
    this.calcInputsMotorcycle.inputsMotorcycle.seniority = seniority;
  }

  private setEnergyDetails(autoSubscriptionForms: {
    fuelFormControl: string;
    taxFormControl: string;
  }) {
    this.inputsMotor.energie = autoSubscriptionForms.fuelFormControl;

    this.iselectedTaxidex = Number(autoSubscriptionForms.taxFormControl);
    let powerIndex = this.iselectedTaxidex;

    if (this.inputsMotor.energie === "FUEL") {
      if (powerIndex === 11) {
        powerIndex = MotorPower.P12_FUEL;
      }
    } else {
      if (this.iselectedTaxidex > 8) {
        powerIndex = MotorPower.PMG10_GASOLINE;
      }
    }

    this.inputsMotor.puissance = powerIndex;
  }

  setLegalQuality(autoSubscriptionForms: {
    ownershipFormControl: string;
    insuredFormControl: string;
  }) {
    if (!autoSubscriptionForms) return; // Guard clause

    const { ownershipFormControl } = autoSubscriptionForms;

    this.inputsMotor.legalQuality =
      ownershipFormControl === "Yes" ? "MORALE" : "PHYSIQUE";
  }

  private setAdditionalDetails(autoSubscriptionForms: AutoSubscriptionForms) {
    this.inputsMotor.periodicity =
      autoSubscriptionForms.contlengthFormControl.toString();
    this.inputsMotor.nbrePlace = Number(
      autoSubscriptionForms.noseatFormControl,
    );

    this.inputsMotor.valeurNeuve = this.parseNumber(
      autoSubscriptionForms.newvalFormControl ?? "",
    );
    this.inputsMotor.valeurVenale = this.parseNumber(
      autoSubscriptionForms.marktvalFormControl ?? "",
    );

    this.inputsMotor.authorClaim =
      autoSubscriptionForms.accdntFormControl === "YES" ? "YES" : "NO";

    this.calcInputsMotorcycle.inputsMotorcycle.authorClaim =
      this.inputsMotor.authorClaim;

    this.inputsMotor.dmc = this.formatDate(
      autoSubscriptionForms.firstuseFormControl,
      "dd/MM/yyyy",
    );

    this.inputsMotor.effectiveDate = this.formatDate(
      autoSubscriptionForms.effdateFormControl,
      "yyyy-MM-dd",
    );
  }

  private parseNumber(value: string): number {
    return Number(value?.replace(/\D+/g, ""));
  }

  private formatDate(date: Date, format: string): string {
    return this.datepipe.transform(date, format) || "";
  }

  checkCustomerEmailValidators() {
    this.customerServiceService
      .uniqueCustomerEmailValidators(this.customer?.emailID ?? "")
      .subscribe((data) => {
        if (data?.exists) {
          if (this.quotationselection === "1") {
            this.handleAutoQuoteCalc();
          } else if (this.quotationselection === "2") {
            this.handleMotorCycleQuoteCalc();
          }
        } else {
          this.handledEditLeadToCustomerComponent();
        }
      });
  }

  handledEditLeadToCustomerComponent() {
    const dialogRef = this._dialogService.showDialog(
      EditLeadToCustomerComponent,
      { email: this.customer.emailID },
    );

    dialogRef.afterClosed().subscribe((value) => {
      if (value.isUpdateData) {
        this.quoteServiceService.newSimulationEmail = value.email;
        if (this.quotationselection === "1") {
          this.handleAutoQuoteCalc(value?.email);
        } else if (this.quotationselection === "2") {
          this.handleMotorCycleQuoteCalc(value?.email);
        }
      } else {
        this.isSubmitedLoading = false;
      }
    });
  }

  handleAutoQuoteCalc(email?: string) {
    this.newAutoQuoteCalcMotorReq = this.inputsMotor;

    const resolvedEmail = email || this.customer.emailID;

    this.newAutoQuoteCalcMotorReq.email = resolvedEmail;

    this.basicLoaderService.handleBundleLoading(true);
    this.QuoteCalcAutoService.postNewAutoQuoteCalc(
      this.newAutoQuoteCalcMotorReq,
    ).subscribe({
      next: (data) => {
        this.isSubmitedLoading = false;
        this.basicLoaderService.handleBundleLoading(false);
        this.newAutoQuotationResp = data;

        this.QuoteCalcAutoService.setAutoQuoteCalc = this.newAutoQuotationResp;

        const hasSucceFullData = { isSaved: true, isAutoCalculate: true };

        this.aftersubmit.emit(hasSucceFullData);
      },
      error: () => {
        this.isSubmitedLoading = false;
        this.basicLoaderService.handleBundleLoading(false);
      },
    });
  }

  handleMotorCycleQuoteCalc(email?: string) {
    this.basicLoaderService.handleBundleLoading(true);

    const { autoSubscriptionForms, customerEtudesForms } =
      this.quoteAutoForms.value;
    const resolvedEmail = this.resolveEmail(email, customerEtudesForms.emailID);

    this.populateCalcInputsMotorcycle(autoSubscriptionForms, resolvedEmail);
    this.populateCotationMotorcycleData(autoSubscriptionForms, resolvedEmail);

    this.QuoteCalcAutoService.MotorCycleQuoteCalc(
      this.cotationMotorcycleData,
    ).subscribe({
      next: (resp) => this.handleSuccess(resp),
      error: () => this.handleError(),
    });
  }

  private resolveEmail(providedEmail?: string, formEmail?: string): string {
    return providedEmail || formEmail || "";
  }

  private populateCalcInputsMotorcycle(
    autoSubscriptionForms: {
      employmentFormControl: string;
      cubcapFormControl: string;
      contlengthFormControl: number;
      effdateFormControl: Date;
    },
    email: string,
  ) {
    const dtEffective: Date = autoSubscriptionForms.effdateFormControl;

    this.calcInputsMotorcycle.customerEmail = email;
    this.calcInputsMotorcycle.inputsMotorcycle = {
      profession: autoSubscriptionForms.employmentFormControl,
      cylinder: autoSubscriptionForms.cubcapFormControl,
      effectiveDate: this.formatDate(dtEffective, "dd/MM/yyyy"),
      periodicity: autoSubscriptionForms.contlengthFormControl,
      typeClient: this.calcInputsMotorcycle.inputsMotorcycle.typeClient,
      seniority: this.calcInputsMotorcycle.inputsMotorcycle.seniority,
      authorClaim: "NO",
    };
  }

  private populateCotationMotorcycleData(
    autoSubscriptionForms: {
      employmentFormControl: string;
      cubcapFormControl: string;
      contlengthFormControl: any;
      effdateFormControl: Date;
    },
    email: string,
  ) {
    const dtEffective: Date = autoSubscriptionForms.effdateFormControl;

    this.cotationMotorcycleData.customerEmail = email;
    this.cotationMotorcycleData.inputsMotorcycle = {
      email,
      profession: autoSubscriptionForms.employmentFormControl,
      cylinder: autoSubscriptionForms.cubcapFormControl,
      typeClient: this.calcInputsMotorcycle.inputsMotorcycle.typeClient,
      periodicity: autoSubscriptionForms.contlengthFormControl.toString(),
      seniority: this.calcInputsMotorcycle.inputsMotorcycle.seniority,
      effectiveDate: this.formatDate(dtEffective, "yyyy-MM-dd"),
      authorClaim: "NO",
    };
  }

  private handleSuccess(resp: Motorcyclequotation | UnderwriterMotor) {
    this.underwriterMotor = resp as UnderwriterMotor;
    this.isSubmitedLoading = false;
    this.basicLoaderService.handleBundleLoading(false);

    this.QuoteCalcAutoService.setMotorCycleQuoteCalc(
      resp as Motorcyclequotation,
      false,
    );
    const hasSucceFullData = { isSaved: true, isAutoCalculate: false };
    this.aftersubmit.emit(hasSucceFullData);
  }

  private handleError() {
    this.isSubmitedLoading = false;
    this.basicLoaderService.handleBundleLoading(false);
  }
}
