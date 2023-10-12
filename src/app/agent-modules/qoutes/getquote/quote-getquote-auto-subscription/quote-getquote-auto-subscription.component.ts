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
} from '&app/agent-modules/models/NonLifeQuoteDs';
import { PeriodicityNonLife } from '&app/agent-modules/models/subscriptionDS';
import { NonlifeQuoteCalcAutoService } from '&app/agent-modules/services/nonlife-quote-calc-auto.service';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { DateAdapter } from '@angular/material/core';

@Component({
  selector: 'app-quote-getquote-auto-subscription',
  templateUrl: './quote-getquote-auto-subscription.component.html',
  styleUrls: ['./quote-getquote-auto-subscription.component.scss'],
})
export class QuoteGetquoteAutoSubscriptionComponent implements OnInit {
  @Output()
  inputChanged: EventEmitter<boolean> = new EventEmitter<boolean>();
  @Output() aftersubmit: EventEmitter<boolean> = new EventEmitter<boolean>();
  quotationselection: string = '1';
  insuranceselection: string;
  contractselection: string;
  hideRequired: boolean = true;
  iselectedTaxidex: number = 0;

  inputsMotor: InputsMotor = {
    profession: '',
    energie: '',
    motorPower: '',
    legalQuality: '',
    dmc: '',
    valeurNeuve: 0,
    valeurVenale: 0,
    numberSeats: 0,
    typeClient: '',
    seniority: '',
    periodicity: 0,
    effectiveDate: '',
    authorClaim: '',
  };
  calcInputsMotor: CalcInputsMotor = {
    customerEmail: '',
    inputsMotor: this.inputsMotor,
  };

  equivalentMotor: EquivalentMotor = {
    id: 0,
    indexVE: false,
    libelle: '',
    amount: 0,
    selectable: 0,
    refs: '',
    mttc: 0,
    mtax: 0,
  };
  assistanceMotor: AssistanceMotor = {
    id: 0,
    indexAA: false,
    assistance: '',
    montant: 0,
    selectionnable: 0,
    refs: '',
    mttc: 0,
    mtax: 0,
  };
  motorAccessory: MotorAccessory = {
    from: '',
    begin: 0,
    end: 0,
    fees: 0,
  };
  warrantyMotor: WarrantyMotor = {
    id: 0,
    garantie: '',
    montant: 0,
    obligatoire: 0,
    indexGarOP: false,
    refs: '',
    mttc: 0,
    mtax: 0,
  };

  formulesMotor: FormulesMotor = {
    positionId: 0,
    formula: '',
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
    soucrivable: '',
    garanties: [],
    assistance: [],
    vehiculeOption: [],
  };
  offerMotor: OfferMotor = {
    formules: [],
  };
  infoQuotationMotor: InfoQuotationMotor = {
    profession: '',
    motorPower: '',
    energy: '',
    dmc: '',
    valeurNeuve: 0,
    valeurVenale: 0,
    numberSeats: '',
    bonus: '',
    redComm: '',
    periodicity: PeriodicityNonLife.MONTHLY,
    motorType: MotorType.PHYSIQUE,
    categorie: '',
    nbrFormule: '',
    cotationNumber: '',
  };
  underwriterMotor: UnderwriterMotor = {
    periodicity: PeriodicityNonLife.MONTHLY,
    annexeQuotationMotor: this.infoQuotationMotor,
    offer: this.offerMotor,
    accessory: [],
  };
  inputsMotorcycle: InputsMotorcycle = {
    profession: '',
    cylinder: '',
    typeClient: '',
    periodicity: 0,
    seniority: '',
    effectiveDate: '',
    authorClaim: '',
  };
  calcInputsMotorcycle: CalcInputsMotorcycle = {
    customerEmail: '',
    inputsMotorcycle: this.inputsMotorcycle,
  };
  devisMotorcycle: DevisMotorcycle = {
    bonus: '',
    cylinder: '',
    profession: '',
    redComm: '',
  };
  motorcyclequotation: Motorcyclequotation = {
    garantie2roues: [],
    annexeQuotationMotorcycle: this.devisMotorcycle,
    formula: '',
    typeClient: '',
    premiumAnnualHT: 0,
    feesAccessory: 0,
    contributingAccessory: 0,
    taxes: 0,
    totalPremium: 0,
    amountFGA: 0,
    premiumTotalPayer: 0,
    cotationNumber: '',
    nombreMois: '',
    primeRC: 0,
    periodicity: 0,
  };
  myFormAutoSubscription = this.formBuilder.group({
    ownershipFormControl: new FormControl(''),
    insured1FormControl: new FormControl(''),
    inssince1FormControl: new FormControl(''),
    accdnt1FormControl: new FormControl(''),
    gender1FormControl: new FormControl(''),
    employment1FormControl: new FormControl(''),
    fuelFormControl: new FormControl(''),
    taxFormControl: new FormControl(''),
    firstuseFormControl: new FormControl(''),
    noseatFormControl: new FormControl(''),
    effdate1FormControl: new FormControl(''),
    contlength1FormControl: new FormControl('10'),
    newvalFormControl: new FormControl(''),
    marktvalFormControl: new FormControl(''),
    insured2FormControl: new FormControl(''),
    inssince2FormControl: new FormControl(''),
    accdnt2FormControl: new FormControl(''),
    gender2FormControl: new FormControl(''),
    employment2FormControl: new FormControl(''),
    effdate2FormControl: new FormControl(''),
    contlength2FormControl: new FormControl('10'),
    cubcapFormControl: new FormControl(''),
  });

  constructor(
    private currencypipe: CurrencyPipe,
    private formBuilder: FormBuilder,
    private datepipe: DatePipe,
    private QuoteCalcAutoService: NonlifeQuoteCalcAutoService,
    private dateAdapter: DateAdapter<Date>
  ) {
    this.dateAdapter.setLocale('en-GB');
  }

  ngOnInit(): void {
    this.myFormAutoSubscription
      .get('ownershipFormControl')
      ?.setValidators([Validators.required]);
    this.myFormAutoSubscription
      .get('insured1FormControl')
      ?.setValidators([Validators.required]);
    this.myFormAutoSubscription
      .get('gender1FormControl')
      ?.setValidators([Validators.required]);
    this.myFormAutoSubscription
      .get('employment1FormControl')
      ?.setValidators([Validators.required]);
    this.myFormAutoSubscription
      .get('fuelFormControl')
      ?.setValidators([Validators.required]);
    this.myFormAutoSubscription
      .get('taxFormControl')
      ?.setValidators([Validators.required]);
    this.myFormAutoSubscription
      .get('firstuseFormControl')
      ?.setValidators([Validators.required]);
    this.myFormAutoSubscription
      .get('noseatFormControl')
      ?.setValidators([Validators.required]);
    this.myFormAutoSubscription
      .get('effdate1FormControl')
      ?.setValidators([Validators.required]);
    this.myFormAutoSubscription
      .get('contlength1FormControl')
      ?.setValidators([Validators.required]);
    this.myFormAutoSubscription
      .get('newvalFormControl')
      ?.setValidators([Validators.required]);
    this.myFormAutoSubscription
      .get('marktvalFormControl')
      ?.setValidators([Validators.required]);
    this.myFormAutoSubscription.updateValueAndValidity();

    this.myFormAutoSubscription.valueChanges.subscribe((selectedValue) => {
      if (this.myFormAutoSubscription.valid) {
        this.inputChanged.emit(true);
      } else {
        this.inputChanged.emit(false);
      }
    });

    this.myFormAutoSubscription.valueChanges.subscribe((form) => {
      if (form.newvalFormControl) {
        this.myFormAutoSubscription.patchValue(
          {
            newvalFormControl: this.currencypipe.transform(
              form.newvalFormControl.replace(/\D/g, ''),
              'CAD',
              '',
              '1.0-0',
              'fr'
            ),
          },
          { emitEvent: false }
        );
      }

      if (form.marktvalFormControl) {
        this.myFormAutoSubscription.patchValue(
          {
            marktvalFormControl: this.currencypipe.transform(
              form.marktvalFormControl.replace(/\D/g, ''),
              'CAD',
              '',
              '1.0-0',
              'fr'
            ),
          },
          { emitEvent: false }
        );
      }
    });
  }

  onChange(value: any) {
    this.quotationselection = value.value;

    if (this.quotationselection == '1') {
      this.myFormAutoSubscription
        .get('ownershipFormControl')
        ?.setValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('ownershipFormControl')
        ?.updateValueAndValidity();

      this.myFormAutoSubscription
        .get('insured1FormControl')
        ?.setValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('insured1FormControl')
        ?.updateValueAndValidity();

      this.myFormAutoSubscription
        .get('gender1FormControl')
        ?.setValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('gender1FormControl')
        ?.updateValueAndValidity();

      this.myFormAutoSubscription
        .get('employment1FormControl')
        ?.setValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('employment1FormControl')
        ?.updateValueAndValidity();

      this.myFormAutoSubscription
        .get('fuelFormControl')
        ?.setValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('fuelFormControl')
        ?.updateValueAndValidity();

      this.myFormAutoSubscription
        .get('taxFormControl')
        ?.setValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('taxFormControl')
        ?.updateValueAndValidity();

      this.myFormAutoSubscription
        .get('firstuseFormControl')
        ?.setValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('firstuseFormControl')
        ?.updateValueAndValidity();

      this.myFormAutoSubscription
        .get('noseatFormControl')
        ?.setValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('noseatFormControl')
        ?.updateValueAndValidity();

      this.myFormAutoSubscription
        .get('effdate1FormControl')
        ?.setValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('effdate1FormControl')
        ?.updateValueAndValidity();

      this.myFormAutoSubscription
        .get('contlength1FormControl')
        ?.setValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('contlength1FormControl')
        ?.updateValueAndValidity();

      this.myFormAutoSubscription
        .get('newvalFormControl')
        ?.setValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('newvalFormControl')
        ?.updateValueAndValidity();

      this.myFormAutoSubscription
        .get('marktvalFormControl')
        ?.setValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('marktvalFormControl')
        ?.updateValueAndValidity();

      this.myFormAutoSubscription
        .get('insured2FormControl')
        ?.removeValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('insured2FormControl')
        ?.updateValueAndValidity();

      this.myFormAutoSubscription
        .get('gender2FormControl')
        ?.removeValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('gender2FormControl')
        ?.updateValueAndValidity();

      this.myFormAutoSubscription
        .get('employment2FormControl')
        ?.removeValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('employment2FormControl')
        ?.updateValueAndValidity();

      this.myFormAutoSubscription
        .get('effdate2FormControl')
        ?.removeValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('effdate2FormControl')
        ?.updateValueAndValidity();

      this.myFormAutoSubscription
        .get('contlength2FormControl')
        ?.removeValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('contlength2FormControl')
        ?.updateValueAndValidity();

      this.myFormAutoSubscription
        .get('cubcapFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('cubcapFormControl')
        ?.updateValueAndValidity();

      this.myFormAutoSubscription.updateValueAndValidity();
    } else if (this.quotationselection == '2') {
      this.myFormAutoSubscription
        .get('insured2FormControl')
        ?.setValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('insured2FormControl')
        ?.updateValueAndValidity();

      this.myFormAutoSubscription
        .get('gender2FormControl')
        ?.setValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('gender2FormControl')
        ?.updateValueAndValidity();

      this.myFormAutoSubscription
        .get('employment2FormControl')
        ?.setValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('employment2FormControl')
        ?.updateValueAndValidity();

      this.myFormAutoSubscription
        .get('effdate2FormControl')
        ?.setValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('effdate2FormControl')
        ?.updateValueAndValidity();

      this.myFormAutoSubscription
        .get('contlength2FormControl')
        ?.setValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('contlength2FormControl')
        ?.updateValueAndValidity();

      this.myFormAutoSubscription
        .get('cubcapFormControl')
        ?.setValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('cubcapFormControl')
        ?.updateValueAndValidity();

      this.myFormAutoSubscription
        .get('ownershipFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('ownershipFormControl')
        ?.updateValueAndValidity();

      this.myFormAutoSubscription
        .get('insured1FormControl')
        ?.removeValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('insured1FormControl')
        ?.updateValueAndValidity();

      this.myFormAutoSubscription
        .get('gender1FormControl')
        ?.removeValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('gender1FormControl')
        ?.updateValueAndValidity();

      this.myFormAutoSubscription
        .get('employment1FormControl')
        ?.removeValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('employment1FormControl')
        ?.updateValueAndValidity();

      this.myFormAutoSubscription
        .get('fuelFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('fuelFormControl')
        ?.updateValueAndValidity();

      this.myFormAutoSubscription
        .get('taxFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('taxFormControl')
        ?.updateValueAndValidity();

      this.myFormAutoSubscription
        .get('firstuseFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('firstuseFormControl')
        ?.updateValueAndValidity();

      this.myFormAutoSubscription
        .get('noseatFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('noseatFormControl')
        ?.updateValueAndValidity();

      this.myFormAutoSubscription
        .get('effdate1FormControl')
        ?.removeValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('effdate1FormControl')
        ?.updateValueAndValidity();

      this.myFormAutoSubscription
        .get('contlength1FormControl')
        ?.removeValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('contlength1FormControl')
        ?.updateValueAndValidity();

      this.myFormAutoSubscription
        .get('newvalFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('newvalFormControl')
        ?.updateValueAndValidity();

      this.myFormAutoSubscription
        .get('marktvalFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('marktvalFormControl')
        ?.updateValueAndValidity();

      this.myFormAutoSubscription.updateValueAndValidity();
    }
  }

  onPolicyChange(value: string) {
    this.contractselection = value;

    if (this.quotationselection == '1' && this.contractselection == 'Yes') {
      this.myFormAutoSubscription
        .get('inssince1FormControl')
        ?.setValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('inssince1FormControl')
        ?.updateValueAndValidity();

      this.myFormAutoSubscription
        .get('accdnt1FormControl')
        ?.setValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('accdnt1FormControl')
        ?.updateValueAndValidity();

      this.myFormAutoSubscription.updateValueAndValidity();
    } else if (
      this.quotationselection == '1' &&
      this.contractselection == 'No'
    ) {
      this.myFormAutoSubscription
        .get('inssince1FormControl')
        ?.removeValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('inssince1FormControl')
        ?.updateValueAndValidity();

      this.myFormAutoSubscription
        .get('accdnt1FormControl')
        ?.removeValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('accdnt1FormControl')
        ?.updateValueAndValidity();

      this.myFormAutoSubscription.updateValueAndValidity();
    }
  }

  onInsuranceChange(value: string) {
    this.insuranceselection = value;
    if (this.quotationselection == '2' && this.insuranceselection == 'Yes') {
      this.myFormAutoSubscription
        .get('inssince2FormControl')
        ?.setValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('inssince2FormControl')
        ?.updateValueAndValidity();

      this.myFormAutoSubscription
        .get('accdnt2FormControl')
        ?.setValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('accdnt2FormControl')
        ?.updateValueAndValidity();
      this.myFormAutoSubscription.updateValueAndValidity();
    } else if (
      this.quotationselection == '2' &&
      this.insuranceselection == 'No'
    ) {
      this.myFormAutoSubscription
        .get('inssince2FormControl')
        ?.removeValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('inssince2FormControl')
        ?.updateValueAndValidity();

      this.myFormAutoSubscription
        .get('accdnt2FormControl')
        ?.removeValidators([Validators.required]);
      this.myFormAutoSubscription
        .get('accdnt2FormControl')
        ?.updateValueAndValidity();

      this.myFormAutoSubscription.updateValueAndValidity();
    }
  }
  async onSubmit() {
    console.warn('onsubmit');
    if (this.myFormAutoSubscription.valid && this.quotationselection == '1') {
      if (this.myFormAutoSubscription.value.ownershipFormControl == 'Yes') {
        this.inputsMotor.profession = 'COMPANY';
      } else {
        this.inputsMotor.profession =
          this.myFormAutoSubscription.value.employment1FormControl;
      }
      if (this.myFormAutoSubscription.value.insured1FormControl == 'Yes') {
        this.inputsMotor.typeClient = 'LAST_CUSTOMER';

        this.inputsMotor.seniority =
          this.myFormAutoSubscription.value.inssince1FormControl;
      } else {
        this.inputsMotor.typeClient = 'NEW_CUSTOMER';
        this.inputsMotor.seniority = 'ZERO_YEAR';
      }

      this.inputsMotor.energie =
        this.myFormAutoSubscription.value.fuelFormControl;
      console.warn('input', this.inputsMotor);
      if (this.inputsMotor.energie == 'FUEL') {
        this.iselectedTaxidex = Number(
          this.myFormAutoSubscription.value.taxFormControl
        );
        let power = MotorPower[this.iselectedTaxidex];
        this.inputsMotor.motorPower = power.toString();
        console.warn('power', power);
        if (this.iselectedTaxidex == 11) {
          this.inputsMotor.motorPower = MotorPower.P12_FUEL.toString();
        }
      } else {
        this.iselectedTaxidex = Number(
          this.myFormAutoSubscription.value.taxFormControl
        );
        let idexx = this.iselectedTaxidex + 13;
        let power = MotorPower[idexx];
        this.inputsMotor.motorPower = power.toString();
        if (this.iselectedTaxidex > 8) {
          this.inputsMotor.motorPower = MotorPower.PMG10_GASOLINE.toString();
        }
      }

      if (
        this.myFormAutoSubscription.value.ownershipFormControl == 'Yes' &&
        this.myFormAutoSubscription.value.insured1FormControl == 'No'
      ) {
        this.inputsMotor.legalQuality = 'MORALE';
      } else if (
        this.myFormAutoSubscription.value.ownershipFormControl == 'No' &&
        this.myFormAutoSubscription.value.insured1FormControl == 'Yes'
      ) {
        this.inputsMotor.legalQuality = 'PHYSIQUE';
      } else if (
        this.myFormAutoSubscription.value.ownershipFormControl == 'Yes' &&
        this.myFormAutoSubscription.value.insured1FormControl == 'Yes'
      ) {
        this.inputsMotor.legalQuality = 'MORALE';
      } else if (
        this.myFormAutoSubscription.value.ownershipFormControl == 'No' &&
        this.myFormAutoSubscription.value.insured1FormControl == 'No'
      ) {
        this.inputsMotor.legalQuality = 'PHYSIQUE';
      } else {
        this.inputsMotor.legalQuality = 'PHYSIQUE';
      }
      this.inputsMotor.periodicity =
        this.myFormAutoSubscription.value.contlength1FormControl;
      this.inputsMotor.numberSeats =
        this.myFormAutoSubscription.value.noseatFormControl;

      var number = Number(
        this.myFormAutoSubscription.value.newvalFormControl.replace(
          /[^0-9\.]+/g,
          ''
        )
      );
      this.inputsMotor.valeurNeuve = number;

      var number2 = Number(
        this.myFormAutoSubscription.value.marktvalFormControl.replace(
          /[^0-9\.]+/g,
          ''
        )
      );
      this.inputsMotor.valeurVenale = number2;

      if (this.myFormAutoSubscription.value.accdnt1FormControl == 'YES') {
        this.inputsMotor.authorClaim =
          this.myFormAutoSubscription.value.accdnt1FormControl;
      } else {
        this.inputsMotor.authorClaim = 'NO';
      }

      let dmc: Date = this.myFormAutoSubscription.value.firstuseFormControl;
      this.inputsMotor.dmc = this.datepipe.transform(dmc, 'dd/MM/yyyy') || '';

      let dtEfective: Date =
        this.myFormAutoSubscription.value.effdate1FormControl;
      this.inputsMotor.effectiveDate =
        this.datepipe.transform(dtEfective, 'yyyy-MM-dd') || '';

      this.calcInputsMotor.inputsMotor = this.inputsMotor;
      this.calcInputsMotor.customerEmail =
        sessionStorage.getItem('getquotecustomeremail') || '';
      console.warn('input', this.calcInputsMotor);

      (
        await this.QuoteCalcAutoService.AutoQuoteCalc(this.calcInputsMotor)
      ).subscribe(async (data) => {
        console.warn('resp', data);
        this.underwriterMotor = data;

        await this.QuoteCalcAutoService.setAutoQuoteCalc(this.underwriterMotor);
        this.aftersubmit.emit(true);
      });
    } else {
      if (this.myFormAutoSubscription.value.insured1FormControl == 'Yes') {
        this.inputsMotorcycle.typeClient = 'LAST_CUSTOMER';

        this.inputsMotorcycle.seniority =
          this.myFormAutoSubscription.value.inssince2FormControl;
      } else {
        this.inputsMotorcycle.typeClient = 'NEW_CUSTOMER';
        this.inputsMotorcycle.seniority = 'ZERO_YEAR';
      }
      this.inputsMotorcycle.periodicity =
        this.myFormAutoSubscription.value.contlength2FormControl;
      this.inputsMotorcycle.cylinder =
        this.myFormAutoSubscription.value.cubcapFormControl;
      let dtEfective: Date =
        this.myFormAutoSubscription.value.effdate2FormControl;
      this.inputsMotorcycle.effectiveDate =
        this.datepipe.transform(dtEfective, 'yyyy-MM-dd') || '';
      if (this.myFormAutoSubscription.value.accdnt1FormControl == 'YES') {
        this.inputsMotorcycle.authorClaim =
          this.myFormAutoSubscription.value.accdnt1FormControl;
      } else {
        this.inputsMotorcycle.authorClaim = 'NO';
      }

      this.inputsMotorcycle.profession =
        this.myFormAutoSubscription.value.employment2FormControl;
      console.log(this.inputsMotorcycle);
      this.calcInputsMotorcycle.customerEmail =
        sessionStorage.getItem('getquotecustomeremail') || '';
      this.calcInputsMotorcycle.inputsMotorcycle = this.inputsMotorcycle;
      (
        await this.QuoteCalcAutoService.MotorCycleQuoteCalc(
          this.calcInputsMotorcycle
        )
      ).subscribe(async (data) => {
        console.warn('resp', data);
        this.motorcyclequotation = data;

        await this.QuoteCalcAutoService.setMotorCycleQuoteCalc(
          this.motorcyclequotation
        );
        console.log(this.motorcyclequotation);
        this.aftersubmit.emit(true);
      });
    }
  }
}
