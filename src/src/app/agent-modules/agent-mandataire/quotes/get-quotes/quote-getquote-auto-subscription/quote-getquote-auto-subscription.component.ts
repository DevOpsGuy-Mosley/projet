import {
  InputsMotor,
  CalcInputsMotor,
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
  MotorPowerGASOLINE,
} from "&app/agent-modules/models/NonLifeQuoteDs";
import { PeriodicityNonLife } from "&app/agent-modules/models/subscriptionDS";
import { NonlifeQuoteCalcAutoService } from "&app/agent-modules/services/nonlife-quote-calc-auto.service";
import { CurrencyPipe, DatePipe } from "@angular/common";
import {
  AfterViewInit,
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
import { CotationMotorcycleDto } from "&app/agent-modules/models/chap-chap.model";
import { DialogService } from "&app/@shares/services/dialog/dialog.service";
import { MatDialog } from "@angular/material/dialog";
import {
  isVenalValueTooHigh,
  removeFormControlValidators,
  setFormControlValidators,
} from "&app/@core/utils/forms-validations";
import { InfoDialogComponent } from "&app/@shares/components/info-dialog/info-dialog.component";

@Component({
  selector: "app-quote-getquote-auto-subscription",
  templateUrl: "./quote-getquote-auto-subscription.component.html",
  styleUrls: ["./quote-getquote-auto-subscription.component.scss"],
})
export class QuoteGetquoteAutoSubscriptionComponent implements AfterViewInit {
  @Output()
  inputChanged: EventEmitter<boolean> = new EventEmitter<boolean>();
  @Output() aftersubmit: EventEmitter<boolean> = new EventEmitter<boolean>();

  @Input() customer: CustomerInfos;
  @Input() quoteAutoForms: FormGroup;
  minDate = new Date();

  quotationselection = "1";
  insuranceselection: string;
  contractselection: string;
  hideRequired = true;
  iselectedTaxidex = 0;
  inputsMotor: InputsMotor = {
    profession: "",
    energie: "",
    motorPower: "",
    legalQuality: "",
    dmc: "",
    valeurNeuve: 0,
    valeurVenale: 0,
    numberSeats: 0,
    typeClient: "",
    seniority: "",
    periodicity: 0,
    effectiveDate: "",
    authorClaim: "",
  };
  calcInputsMotor: CalcInputsMotor = {
    customerEmail: "",
    inputsMotor: this.inputsMotor,
  };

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
  isGasoline = false;

  constructor(
    private currencypipe: CurrencyPipe,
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
  ) {
    this.dateAdapter.setLocale("en-GB");
    this._locale = "fr";
    this._adapter.setLocale(this._locale);
  }

  ngAfterViewInit(): void {
    this.quoteAutoForms
      ?.get("autoSubscriptionForms")
      ?.valueChanges.subscribe((form) => {
        if (form.newvalFormControl) {
          this.quoteAutoForms?.get("autoSubscriptionForms")?.patchValue(
            {
              newvalFormControl: this.currencypipe.transform(
                form.newvalFormControl.replace(/\D/g, ""),
                "CAD",
                "",
                "1.0-0",
                "fr",
              ),
            },
            { emitEvent: false },
          );
        }

        if (form.marktvalFormControl) {
          this.quoteAutoForms?.get("autoSubscriptionForms")?.patchValue(
            {
              marktvalFormControl: this.currencypipe.transform(
                form.marktvalFormControl.replace(/\D/g, ""),
                "CAD",
                "",
                "1.0-0",
                "fr",
              ),
            },
            { emitEvent: false },
          );
        }

        this.isGasoline = form.fuelFormControl === "GASOLINE";
      });
  }

  onChange(value: { value: string }) {
    this.quotationselection = value.value;

    if (this.quotationselection === "1") {
      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("fuelFormControl")
        ?.setValidators([Validators.required]);
      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("fuelFormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("taxFormControl")
        ?.setValidators([Validators.required]);
      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("taxFormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("firstuseFormControl")
        ?.setValidators([Validators.required]);
      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("firstuseFormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("noseatFormControl")
        ?.setValidators([Validators.required]);
      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("noseatFormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("newvalFormControl")
        ?.setValidators([Validators.required]);
      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("newvalFormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("marktvalFormControl")
        ?.setValidators([Validators.required]);
      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("marktvalFormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("cubcapFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("cubcapFormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.updateValueAndValidity();
    } else if (this.quotationselection === "2") {
      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("insuredFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("insuredFormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("fuelFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("fuelFormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("taxFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("taxFormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("firstuseFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("firstuseFormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("noseatFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("noseatFormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("newvalFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("newvalFormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("marktvalFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("marktvalFormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("inssinceFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("inssinceFormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("cubcapFormControl")
        ?.setValidators([Validators.required]);
      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("cubcapFormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("accdntFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("accdntFormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.updateValueAndValidity();
    }
  }

  onPolicyChange(value: string) {
    this.contractselection = value;

    if (this.quotationselection === "1" && this.contractselection === "Yes") {
      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("inssinceFormControl")
        ?.setValidators([Validators.required]);
      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("inssinceFormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("accdntFormControl")
        ?.setValidators([Validators.required]);
      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("accdntFormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.updateValueAndValidity();
    } else if (
      this.quotationselection === "1" &&
      this.contractselection === "No"
    ) {
      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("inssinceFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("inssinceFormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("accdntFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("accdntFormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.updateValueAndValidity();
    }
  }

  onInsuranceChange(value: string) {
    this.insuranceselection = value;
    if (this.quotationselection === "2" && this.insuranceselection === "Yes") {
      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("inssinceFormControl")
        ?.setValidators([Validators.required]);
      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("inssinceFormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("accdntFormControl")
        ?.setValidators([Validators.required]);
      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("accdntFormControl")
        ?.updateValueAndValidity();
      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.updateValueAndValidity();
    } else if (
      this.quotationselection === "2" &&
      this.insuranceselection === "No"
    ) {
      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("inssinceFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("inssinceFormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("accdntFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.get("accdntFormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        ?.get("autoSubscriptionForms")
        ?.updateValueAndValidity();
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
      return "req_field";
    }

    return undefined;
  }

  get marktvalFormControlErrors() {
    const field = this.quoteAutoForms
      ?.get("autoSubscriptionForms")
      ?.get("marktvalFormControl");
    if (field?.errors && (field.touched || field.dirty)) {
      return "req_field";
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

    if (isVenalValueTooHigh(marktvalFormControl)) {
      this.handleInfoDialog("vanal_value_message_in_popup");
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
    if (this.inputsMotor.energie === "FUEL") {
      this.iselectedTaxidex = Number(autoSubscriptionForms.taxFormControl);
      const power = MotorPower[this.iselectedTaxidex];
      this.inputsMotor.motorPower = power.toString();
      if (this.iselectedTaxidex === 12) {
        this.inputsMotor.motorPower = MotorPower.P12_FUEL.toString();
      }
    } else {
      this.iselectedTaxidex = Number(autoSubscriptionForms.taxFormControl);

      if (this.iselectedTaxidex > 8) {
        this.inputsMotor.motorPower = MotorPower[22];
      } else {
        const index = this.iselectedTaxidex + 13;
        const power = MotorPower[index];
        this.inputsMotor.motorPower = power.toString();
      }
    }

    if (
      autoSubscriptionForms.ownershipFormControl === "Yes" &&
      autoSubscriptionForms.insuredFormControl === "No"
    ) {
      this.inputsMotor.legalQuality = "MORALE";
    } else if (
      autoSubscriptionForms.ownershipFormControl === "No" &&
      autoSubscriptionForms.insuredFormControl === "Yes"
    ) {
      this.inputsMotor.legalQuality = "PHYSIQUE";
    } else if (
      autoSubscriptionForms.ownershipFormControl === "Yes" &&
      autoSubscriptionForms.insuredFormControl === "Yes"
    ) {
      this.inputsMotor.legalQuality = "MORALE";
    } else if (
      autoSubscriptionForms.ownershipFormControl === "No" &&
      autoSubscriptionForms.insuredFormControl === "No"
    ) {
      this.inputsMotor.legalQuality = "PHYSIQUE";
    } else {
      this.inputsMotor.legalQuality = "PHYSIQUE";
    }
    this.inputsMotor.periodicity = autoSubscriptionForms.contlengthFormControl;
    this.inputsMotor.numberSeats = autoSubscriptionForms.noseatFormControl;

    const number = Number(
      autoSubscriptionForms.newvalFormControl.replace(/[^0-9]+/g, ""),
    );
    this.inputsMotor.valeurNeuve = number;

    const number2 = Number(
      autoSubscriptionForms.marktvalFormControl.replace(/[^0-9]+/g, ""),
    );
    this.inputsMotor.valeurVenale = number2;

    if (autoSubscriptionForms.accdntFormControl === "YES") {
      this.inputsMotor.authorClaim = autoSubscriptionForms.accdntFormControl;
      this.calcInputsMotorcycle.inputsMotorcycle.authorClaim =
        autoSubscriptionForms.accdntFormControl;
    } else {
      this.inputsMotor.authorClaim = "NO";
      this.calcInputsMotorcycle.inputsMotorcycle.authorClaim = "NO";
    }

    const dmc: Date = autoSubscriptionForms.firstuseFormControl;
    this.inputsMotor.dmc = this.datepipe.transform(dmc, "dd/MM/yyyy") || "";

    const dtEfective: Date = autoSubscriptionForms.effdateFormControl;
    this.inputsMotor.effectiveDate =
      this.datepipe.transform(dtEfective, "yyyy-MM-dd") || "";

    this.checkCustomerEmailValidators();
  }

  checkCustomerEmailValidators() {
    this.customerServiceService
      .uniqueCustomerEmailValidators(this.customer.emailID)
      .subscribe({
        next: () => {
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
        },
        error: () => {
          if (this.quotationselection === "1") {
            this.handleAutoQuoteCalc();
          } else if (this.quotationselection === "2") {
            this.handleMotorCycleQuoteCalc();
          }
        },
      });
  }

  handleAutoQuoteCalc(email?: string) {
    this.calcInputsMotor.inputsMotor = this.inputsMotor;
    this.calcInputsMotor.customerEmail = email ? email : this.customer.emailID;
    this.calcInputsMotor.inputsMotor.email = email
      ? email
      : this.customer.emailID;
    this.basicLoaderService.handleBundleLoading(true);
    this.QuoteCalcAutoService.AutoQuoteCalc(this.calcInputsMotor).subscribe({
      next: (data: UnderwriterMotor) => {
        this.isSubmitedLoading = false;
        this.basicLoaderService.handleBundleLoading(false);
        this.underwriterMotor = data;

        this.QuoteCalcAutoService.setAutoQuoteCalc(
          this.underwriterMotor as UnderwriterMotor,
          true,
        );
        this.aftersubmit.emit(true);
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

    this.calcInputsMotorcycle.customerEmail = email
      ? email
      : customerEtudesForms.emailID;

    this.calcInputsMotorcycle.inputsMotorcycle.profession =
      autoSubscriptionForms.employmentFormControl;
    this.calcInputsMotorcycle.inputsMotorcycle.cylinder =
      autoSubscriptionForms.cubcapFormControl;
    const dtEfective: Date = autoSubscriptionForms.effdateFormControl;

    this.calcInputsMotorcycle.inputsMotorcycle.effectiveDate =
      this.datepipe.transform(dtEfective, "dd/MM/yyyy") || "";
    this.calcInputsMotorcycle.inputsMotorcycle.periodicity =
      autoSubscriptionForms.contlengthFormControl;

    this.cotationMotorcycleData.customerEmail = email
      ? email
      : customerEtudesForms.emailID;
    this.cotationMotorcycleData.inputsMotorcycle = {
      email: email ? email : customerEtudesForms.emailID,
      profession: autoSubscriptionForms.employmentFormControl,
      cylinder: autoSubscriptionForms.cubcapFormControl,
      typeClient: this.calcInputsMotorcycle.inputsMotorcycle.typeClient,
      periodicity:
        this.calcInputsMotorcycle.inputsMotorcycle.periodicity.toString(),
      seniority: this.calcInputsMotorcycle.inputsMotorcycle.seniority,
      effectiveDate: this.datepipe.transform(dtEfective, "yyyy-MM-dd") || "",
      authorClaim: "NO",
    };
    this.QuoteCalcAutoService.MotorCycleQuoteCalc(
      this.cotationMotorcycleData,
    ).subscribe({
      next: (resp) => {
        this.underwriterMotor = resp;
        this.isSubmitedLoading = false;
        this.basicLoaderService.handleBundleLoading(false);
        this.QuoteCalcAutoService.setMotorCycleQuoteCalc(
          resp as unknown as Motorcyclequotation,
          false,
        );
        this.aftersubmit.emit(true);
      },
      error: () => {
        this.isSubmitedLoading = false;
        this.basicLoaderService.handleBundleLoading(false);
      },
    });
  }
}
