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
} from "&app/agent-modules/models/NonLifeQuoteDs";
import { PeriodicityNonLife } from "&app/agent-modules/models/subscriptionDS";
import { NonlifeQuoteCalcAutoService } from "&app/agent-modules/services/nonlife-quote-calc-auto.service";
import { CurrencyPipe, DatePipe } from "@angular/common";
import { Component, EventEmitter, Input, OnInit, Output } from "@angular/core";
import { FormGroup, Validators } from "@angular/forms";
import { DateAdapter } from "@angular/material/core";

@Component({
  selector: "app-quote-getquote-auto-subscription",
  templateUrl: "./quote-getquote-auto-subscription.component.html",
  styleUrls: ["./quote-getquote-auto-subscription.component.scss"],
})
export class QuoteGetquoteAutoSubscriptionComponent implements OnInit {
  @Output()
  inputChanged: EventEmitter<boolean> = new EventEmitter<boolean>();
  @Output() aftersubmit: EventEmitter<boolean> = new EventEmitter<boolean>();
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

  @Input() quoteAutoForms: FormGroup;

  constructor(
    private currencypipe: CurrencyPipe,
    private datepipe: DatePipe,
    private QuoteCalcAutoService: NonlifeQuoteCalcAutoService,
    private dateAdapter: DateAdapter<Date>,
  ) {
    this.dateAdapter.setLocale("en-GB");
  }

  ngOnInit() {
    this.quoteAutoForms
      .get("autoSubscriptionForms")
      ?.get("ownershipFormControl")
      ?.setValidators([Validators.required]);
    this.quoteAutoForms
      .get("autoSubscriptionForms")
      ?.get("insured1FormControl")
      ?.setValidators([Validators.required]);
    this.quoteAutoForms
      .get("autoSubscriptionForms")
      ?.get("gender1FormControl")
      ?.setValidators([Validators.required]);
    this.quoteAutoForms
      .get("autoSubscriptionForms")
      ?.get("employment1FormControl")
      ?.setValidators([Validators.required]);
    this.quoteAutoForms
      .get("autoSubscriptionForms")
      ?.get("fuelFormControl")
      ?.setValidators([Validators.required]);
    this.quoteAutoForms
      .get("autoSubscriptionForms")
      ?.get("taxFormControl")
      ?.setValidators([Validators.required]);
    this.quoteAutoForms
      .get("autoSubscriptionForms")
      ?.get("firstuseFormControl")
      ?.setValidators([Validators.required]);
    this.quoteAutoForms
      .get("autoSubscriptionForms")
      ?.get("noseatFormControl")
      ?.setValidators([Validators.required]);
    this.quoteAutoForms
      .get("autoSubscriptionForms")
      ?.get("effdate1FormControl")
      ?.setValidators([Validators.required]);
    this.quoteAutoForms
      .get("autoSubscriptionForms")
      ?.get("contlength1FormControl")
      ?.setValidators([Validators.required]);
    this.quoteAutoForms
      .get("autoSubscriptionForms")
      ?.get("newvalFormControl")
      ?.setValidators([Validators.required]);
    this.quoteAutoForms
      .get("autoSubscriptionForms")
      ?.get("marktvalFormControl")
      ?.setValidators([Validators.required]);
    this.quoteAutoForms.get("autoSubscriptionForms")?.updateValueAndValidity();

    this.quoteAutoForms
      .get("autoSubscriptionForms")
      ?.valueChanges.subscribe(() => {
        if (this.quoteAutoForms.get("autoSubscriptionForms")?.valid) {
          this.inputChanged.emit(true);
        } else {
          this.inputChanged.emit(false);
        }
      });

    this.quoteAutoForms
      .get("autoSubscriptionForms")
      ?.valueChanges.subscribe((form) => {
        if (form.newvalFormControl) {
          this.quoteAutoForms.get("autoSubscriptionForms")?.patchValue(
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
          this.quoteAutoForms.get("autoSubscriptionForms")?.patchValue(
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
      });
  }

  onChange(value: { value: string }) {
    this.quotationselection = value.value;

    if (this.quotationselection === "1") {
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("ownershipFormControl")
        ?.setValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("ownershipFormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("insured1FormControl")
        ?.setValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("insured1FormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("gender1FormControl")
        ?.setValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("gender1FormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("employment1FormControl")
        ?.setValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("employment1FormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("fuelFormControl")
        ?.setValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("fuelFormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("taxFormControl")
        ?.setValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("taxFormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("firstuseFormControl")
        ?.setValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("firstuseFormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("noseatFormControl")
        ?.setValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("noseatFormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("effdate1FormControl")
        ?.setValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("effdate1FormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("contlength1FormControl")
        ?.setValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("contlength1FormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("newvalFormControl")
        ?.setValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("newvalFormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("marktvalFormControl")
        ?.setValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("marktvalFormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("insured2FormControl")
        ?.removeValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("insured2FormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("gender2FormControl")
        ?.removeValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("gender2FormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("employment2FormControl")
        ?.removeValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("employment2FormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("effdate2FormControl")
        ?.removeValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("effdate2FormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("contlength2FormControl")
        ?.removeValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("contlength2FormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("cubcapFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("cubcapFormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.updateValueAndValidity();
    } else if (this.quotationselection === "2") {
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("insured2FormControl")
        ?.setValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("insured2FormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("gender2FormControl")
        ?.setValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("gender2FormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("employment2FormControl")
        ?.setValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("employment2FormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("effdate2FormControl")
        ?.setValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("effdate2FormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("contlength2FormControl")
        ?.setValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("contlength2FormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("cubcapFormControl")
        ?.setValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("cubcapFormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("ownershipFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("ownershipFormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("insured1FormControl")
        ?.removeValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("insured1FormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("gender1FormControl")
        ?.removeValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("gender1FormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("employment1FormControl")
        ?.removeValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("employment1FormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("fuelFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("fuelFormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("taxFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("taxFormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("firstuseFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("firstuseFormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("noseatFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("noseatFormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("effdate1FormControl")
        ?.removeValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("effdate1FormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("contlength1FormControl")
        ?.removeValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("contlength1FormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("newvalFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("newvalFormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("marktvalFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("marktvalFormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.updateValueAndValidity();
    }
  }

  onPolicyChange(value: string) {
    this.contractselection = value;

    if (this.quotationselection === "1" && this.contractselection === "Yes") {
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("inssince1FormControl")
        ?.setValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("inssince1FormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("accdnt1FormControl")
        ?.setValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("accdnt1FormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.updateValueAndValidity();
    } else if (
      this.quotationselection === "1" &&
      this.contractselection === "No"
    ) {
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("inssince1FormControl")
        ?.removeValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("inssince1FormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("accdnt1FormControl")
        ?.removeValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("accdnt1FormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.updateValueAndValidity();
    }
  }

  onInsuranceChange(value: string) {
    this.insuranceselection = value;
    if (this.quotationselection === "2" && this.insuranceselection === "Yes") {
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("inssince2FormControl")
        ?.setValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("inssince2FormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("accdnt2FormControl")
        ?.setValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("accdnt2FormControl")
        ?.updateValueAndValidity();
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.updateValueAndValidity();
    } else if (
      this.quotationselection === "2" &&
      this.insuranceselection === "No"
    ) {
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("inssince2FormControl")
        ?.removeValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("inssince2FormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("accdnt2FormControl")
        ?.removeValidators([Validators.required]);
      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.get("accdnt2FormControl")
        ?.updateValueAndValidity();

      this.quoteAutoForms
        .get("autoSubscriptionForms")
        ?.updateValueAndValidity();
    }
  }
  async onSubmit() {
    const { autoSubscriptionForms } = this.quoteAutoForms.value;
    if (
      this.quoteAutoForms.get("autoSubscriptionForms")?.valid &&
      this.quotationselection === "1"
    ) {
      if (autoSubscriptionForms.ownershipFormControl === "Yes") {
        this.inputsMotor.profession = "COMPANY";
      } else {
        this.inputsMotor.profession =
          autoSubscriptionForms.employment1FormControl;
      }
      if (autoSubscriptionForms.insured1FormControl === "Yes") {
        this.inputsMotor.typeClient = "LAST_CUSTOMER";

        this.inputsMotor.seniority = autoSubscriptionForms.inssince1FormControl;
      } else {
        this.inputsMotor.typeClient = "NEW_CUSTOMER";
        this.inputsMotor.seniority = "ZERO_YEAR";
      }

      this.inputsMotor.energie = autoSubscriptionForms.fuelFormControl;
      if (this.inputsMotor.energie === "FUEL") {
        this.iselectedTaxidex = Number(autoSubscriptionForms.taxFormControl);
        const power = MotorPower[this.iselectedTaxidex];
        this.inputsMotor.motorPower = power.toString();
        if (this.iselectedTaxidex === 11) {
          this.inputsMotor.motorPower = MotorPower.P12_FUEL.toString();
        }
      } else {
        this.iselectedTaxidex = Number(autoSubscriptionForms.taxFormControl);
        const idexx = this.iselectedTaxidex + 13;
        const power = MotorPower[idexx];
        this.inputsMotor.motorPower = power.toString();
        if (this.iselectedTaxidex > 8) {
          this.inputsMotor.motorPower = MotorPower.PMG10_GASOLINE.toString();
        }
      }

      if (
        autoSubscriptionForms.ownershipFormControl === "Yes" &&
        autoSubscriptionForms.insured1FormControl === "No"
      ) {
        this.inputsMotor.legalQuality = "MORALE";
      } else if (
        autoSubscriptionForms.ownershipFormControl === "No" &&
        autoSubscriptionForms.insured1FormControl === "Yes"
      ) {
        this.inputsMotor.legalQuality = "PHYSIQUE";
      } else if (
        autoSubscriptionForms.ownershipFormControl === "Yes" &&
        autoSubscriptionForms.insured1FormControl === "Yes"
      ) {
        this.inputsMotor.legalQuality = "MORALE";
      } else if (
        autoSubscriptionForms.ownershipFormControl === "No" &&
        autoSubscriptionForms.insured1FormControl === "No"
      ) {
        this.inputsMotor.legalQuality = "PHYSIQUE";
      } else {
        this.inputsMotor.legalQuality = "PHYSIQUE";
      }
      this.inputsMotor.periodicity =
        autoSubscriptionForms.contlength1FormControl;
      this.inputsMotor.numberSeats = autoSubscriptionForms.noseatFormControl;

      const number = Number(
        autoSubscriptionForms.newvalFormControl.replace(/[^0-9]+/g, ""),
      );
      this.inputsMotor.valeurNeuve = number;

      const number2 = Number(
        autoSubscriptionForms.marktvalFormControl.replace(/[^0-9]+/g, ""),
      );
      this.inputsMotor.valeurVenale = number2;

      if (autoSubscriptionForms.accdnt1FormControl === "YES") {
        this.inputsMotor.authorClaim = autoSubscriptionForms.accdnt1FormControl;
      } else {
        this.inputsMotor.authorClaim = "NO";
      }

      const dmc: Date = autoSubscriptionForms.firstuseFormControl;
      this.inputsMotor.dmc = this.datepipe.transform(dmc, "dd/MM/yyyy") || "";

      const dtEfective: Date = autoSubscriptionForms.effdate1FormControl;
      this.inputsMotor.effectiveDate =
        this.datepipe.transform(dtEfective, "yyyy-MM-dd") || "";

      this.calcInputsMotor.inputsMotor = this.inputsMotor;
      this.calcInputsMotor.customerEmail =
        sessionStorage.getItem("getquotecustomeremail") || "";

      (
        await this.QuoteCalcAutoService.AutoQuoteCalc(this.calcInputsMotor)
      ).subscribe(async (data) => {
        this.underwriterMotor = data;
        await this.QuoteCalcAutoService.setAutoQuoteCalc(this.underwriterMotor);
        this.aftersubmit.emit(true);
      });
    } else {
      if (autoSubscriptionForms.insured1FormControl === "Yes") {
        this.inputsMotorcycle.typeClient = "LAST_CUSTOMER";

        this.inputsMotorcycle.seniority =
          autoSubscriptionForms.inssince2FormControl;
      } else {
        this.inputsMotorcycle.typeClient = "NEW_CUSTOMER";
        this.inputsMotorcycle.seniority = "ZERO_YEAR";
      }
      this.inputsMotorcycle.periodicity =
        autoSubscriptionForms.contlength2FormControl;
      this.inputsMotorcycle.cylinder = autoSubscriptionForms.cubcapFormControl;
      const dtEfective: Date = autoSubscriptionForms.effdate2FormControl;
      this.inputsMotorcycle.effectiveDate =
        this.datepipe.transform(dtEfective, "yyyy-MM-dd") || "";
      if (autoSubscriptionForms.accdnt1FormControl === "YES") {
        this.inputsMotorcycle.authorClaim =
          autoSubscriptionForms.accdnt1FormControl;
      } else {
        this.inputsMotorcycle.authorClaim = "NO";
      }

      this.inputsMotorcycle.profession =
        autoSubscriptionForms.employment2FormControl;
      console.log(this.inputsMotorcycle);
      this.calcInputsMotorcycle.customerEmail =
        sessionStorage.getItem("getquotecustomeremail") || "";
      this.calcInputsMotorcycle.inputsMotorcycle = this.inputsMotorcycle;
      (
        await this.QuoteCalcAutoService.MotorCycleQuoteCalc(
          this.calcInputsMotorcycle,
        )
      ).subscribe(async (data) => {
        this.motorcyclequotation = data;

        await this.QuoteCalcAutoService.setMotorCycleQuoteCalc(
          this.motorcyclequotation,
        );
        this.aftersubmit.emit(true);
      });
    }
  }
}
