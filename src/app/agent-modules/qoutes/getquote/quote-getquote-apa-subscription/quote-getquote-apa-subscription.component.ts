import {
  InputsAPA,
  ApaQuoteCalcReq,
  ApaQuoteCalcResp,
  TarificateurAPA,
  SaveApaQuoteCalcValuesReq,
  SocioProfessionalCategory,
  ReasonForAPAInsuCancelation,
} from '&app/agent-modules/models/NonLifeQuoteDs';
import { CustomerServiceService } from '&app/agent-modules/services/customer-service.service';
import { NonlifequotecalcapaServiceService } from '&app/agent-modules/services/nonlifequotecalcapa-service.service';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { DateAdapter } from '@angular/material/core';
import { Router } from '@angular/router';
import { RepresentativeAgentDto } from 'src/app/Model/authModelDS';

@Component({
  selector: 'app-quote-getquote-apa-subscription',
  templateUrl: './quote-getquote-apa-subscription.component.html',
  styleUrls: ['./quote-getquote-apa-subscription.component.scss'],
})
export class QuoteGetquoteApaSubscriptionComponent implements OnInit {
  @Output()
  inputChanged: EventEmitter<boolean> = new EventEmitter<boolean>();

  @Output() aftersubmit: EventEmitter<boolean> = new EventEmitter<boolean>();

  minDate: Date;
  professionalselection: string;
  illnessselection: string;
  insuranceselection: string;
  reasonselection: string;
  ngSelect = 'No';
  ngSelect1 = 'No';
  ngSelect2 = 'No';
  ngSelect3 = 'No';
  hideRequired: boolean = true;

  inputsAPA: InputsAPA = {
    categorySP: 0,
    deathCapital: 0,
    disabilityCapital: 0,
    medicalFees: 0,
    email: '',
    effectiveDate: '',
    mainActivity: '',
    sportPratice: false,
    manualWork: false,
    historiqueCouverture: false,
    resiliationContrat: false,
    raisonresiliation: 'DEFAULT',
    dateofBirth: '',
  };

  apaQuoteCalcReq: ApaQuoteCalcReq = {
    customerEmail: '',
    agentEmail: '',
    inputsAPAObj: this.inputsAPA,
  };

  apaQuoteCalcResp: ApaQuoteCalcResp;
  agentDtls: RepresentativeAgentDto = {
    id: 0,
    codedp: '',
    nameagent: '',
    phone: '',
    email: '',
    typeAgent: '',
    active: false,
    nomPS: '',
    codeAgency: '',
  };
  tarificateurAPA: TarificateurAPA = {
    categorySP: '',
    classSP: '',
    deathCapital: 0,
    disabilityCapital: 0,
    medicalFees: 0,
    deathPremium: 0,
    permanentDisabilityPremium: 0,
    medicalExpensesPremium: 0,
    annualPremium: 0,
    accessoryCompany: 0,
    tax: 0,
    premiumPaid: 0,
    effectiveDate: '',
    endDate: '',
    cotationNumber: '',
    ageSouscripteur: '',
  };
  saveApaQuoteCalcValuesReq: SaveApaQuoteCalcValuesReq = {
    customerEmail: '',
    tarificateurAPAObj: this.tarificateurAPA,
    apaQuoteCalcReqObj: this.apaQuoteCalcReq,
  };

  myFormAPASubscription = this.formBuilder.group({
    primaryactFormControl: new FormControl(''),
    manualworkFormControl: new FormControl(''),
    prosportFormControl: new FormControl(''),
    illnessFormControl: new FormControl(''),
    deathFormControl: new FormControl(''),
    disabilityFormControl: new FormControl(''),
    medexpFormControl: new FormControl(''),
    effdateFormControl: new FormControl(''),
    personalaccinsFormControl: new FormControl(''),
    terminationFormControl: new FormControl(''),
    reasonFormControl: new FormControl(''),
  });

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private datepipe: DatePipe,
    private nonlifeapaservice: NonlifequotecalcapaServiceService,
    private currencypipe: CurrencyPipe,
    private CustomerService: CustomerServiceService,
    private dateAdapter: DateAdapter<Date>
  ) {
    this.dateAdapter.setLocale('en-GB');
  }

  ngOnInit(): void {
    this.myFormAPASubscription
      .get('primaryactFormControl')
      ?.setValidators([Validators.required]);
    this.myFormAPASubscription
      .get('manualworkFormControl')
      ?.setValidators([Validators.required]);
    this.myFormAPASubscription
      .get('prosportFormControl')
      ?.setValidators([Validators.required]);
    this.myFormAPASubscription
      .get('illnessFormControl')
      ?.setValidators([Validators.required]);
    this.myFormAPASubscription
      .get('deathFormControl')
      ?.setValidators([Validators.required]);
    this.myFormAPASubscription
      .get('disabilityFormControl')
      ?.setValidators([Validators.required]);
    this.myFormAPASubscription
      .get('medexpFormControl')
      ?.setValidators([Validators.required]);
    this.myFormAPASubscription
      .get('effdateFormControl')
      ?.setValidators([Validators.required]);
    this.myFormAPASubscription
      .get('personalaccinsFormControl')
      ?.setValidators([Validators.required]);
    this.myFormAPASubscription
      .get('terminationFormControl')
      ?.setValidators([Validators.required]);
    this.myFormAPASubscription
      .get('reasonFormControl')
      ?.setValidators([Validators.required]);
    this.myFormAPASubscription.updateValueAndValidity();

    this.minDate = new Date();

    this.minDate.setDate(this.minDate.getDate() + 1);
    this.myFormAPASubscription.patchValue({
      effdateFormControl: this.minDate,
    });

    this.myFormAPASubscription.valueChanges.subscribe((selectedValue) => {
      if (this.myFormAPASubscription.valid) {
        this.inputChanged.emit(true);
      } else {
        this.inputChanged.emit(false);
      }
    });

    this.myFormAPASubscription.valueChanges.subscribe((form) => {
      if (form.deathFormControl) {
        this.myFormAPASubscription.patchValue(
          {
            deathFormControl: this.currencypipe.transform(
              form.deathFormControl.replace(/\D/g, '').replace(/^ +/, ''),
              'CAD',
              '',
              '1.0-0',
              'fr'
            ),
          },
          { emitEvent: false }
        );
      }

      if (form.disabilityFormControl) {
        this.myFormAPASubscription.patchValue(
          {
            disabilityFormControl: this.currencypipe.transform(
              form.disabilityFormControl.replace(/\D/g, '').replace(/^ +/, ''),
              'CAD',
              '',
              '1.0-0',
              'fr'
            ),
          },
          { emitEvent: false }
        );
      }

      if (form.medexpFormControl) {
        this.myFormAPASubscription.patchValue(
          {
            medexpFormControl: this.currencypipe.transform(
              form.medexpFormControl.replace(/\D/g, '').replace(/^ +/, ''),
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

  onProChange(value: string) {
    this.professionalselection = value;

    if (this.professionalselection == 'No') {
      this.myFormAPASubscription
        .get('illnessFormControl')
        ?.setValidators([Validators.required]);
      this.myFormAPASubscription
        .get('illnessFormControl')
        ?.updateValueAndValidity();
      this.myFormAPASubscription
        .get('deathFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.nonlifeapaservice.tenLakhFiveCroreValidator(),
          ])
        );
      this.myFormAPASubscription
        .get('deathFormControl')
        ?.updateValueAndValidity();
      this.myFormAPASubscription
        .get('disabilityFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.nonlifeapaservice.tenLakhFiveCroreValidator(),
          ])
        );
      this.myFormAPASubscription
        .get('disabilityFormControl')
        ?.updateValueAndValidity();
      this.myFormAPASubscription
        .get('medexpFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.nonlifeapaservice.oneLakhTenLkahValidator(),
          ])
        );
      this.myFormAPASubscription
        .get('medexpFormControl')
        ?.updateValueAndValidity();
      this.myFormAPASubscription
        .get('effdateFormControl')
        ?.setValidators([Validators.required]);
      this.myFormAPASubscription
        .get('effdateFormControl')
        ?.updateValueAndValidity();
      this.myFormAPASubscription
        .get('personalaccinsFormControl')
        ?.setValidators([Validators.required]);
      this.myFormAPASubscription
        .get('personalaccinsFormControl')
        ?.updateValueAndValidity();
      this.myFormAPASubscription
        .get('terminationFormControl')
        ?.setValidators([Validators.required]);
      this.myFormAPASubscription
        .get('terminationFormControl')
        ?.updateValueAndValidity();
      this.myFormAPASubscription
        .get('reasonFormControl')
        ?.setValidators([Validators.required]);
      this.myFormAPASubscription
        .get('reasonFormControl')
        ?.updateValueAndValidity();
    } else if (this.professionalselection == 'Yes') {
      this.myFormAPASubscription
        .get('illnessFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormAPASubscription
        .get('illnessFormControl')
        ?.updateValueAndValidity();
      this.myFormAPASubscription
        .get('deathFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormAPASubscription
        .get('deathFormControl')
        ?.updateValueAndValidity();
      this.myFormAPASubscription
        .get('disabilityFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormAPASubscription
        .get('disabilityFormControl')
        ?.updateValueAndValidity();
      this.myFormAPASubscription
        .get('medexpFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormAPASubscription
        .get('medexpFormControl')
        ?.updateValueAndValidity();
      this.myFormAPASubscription
        .get('effdateFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormAPASubscription
        .get('effdateFormControl')
        ?.updateValueAndValidity();
      this.myFormAPASubscription
        .get('personalaccinsFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormAPASubscription
        .get('personalaccinsFormControl')
        ?.updateValueAndValidity();
      this.myFormAPASubscription
        .get('terminationFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormAPASubscription
        .get('terminationFormControl')
        ?.updateValueAndValidity();
      this.myFormAPASubscription
        .get('reasonFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormAPASubscription
        .get('reasonFormControl')
        ?.updateValueAndValidity();
      alert('Professional sports are excluded');
      this.router.navigate(['/Quotes/GetQuote']);
    }
  }

  onIllnessChange(value: string) {
    this.illnessselection = value;

    if (this.professionalselection == 'No' && this.illnessselection == 'No') {
      this.myFormAPASubscription
        .get('deathFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.nonlifeapaservice.tenLakhFiveCroreValidator(),
          ])
        );
      this.myFormAPASubscription
        .get('deathFormControl')
        ?.updateValueAndValidity();
      this.myFormAPASubscription
        .get('disabilityFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.nonlifeapaservice.tenLakhFiveCroreValidator(),
          ])
        );
      this.myFormAPASubscription
        .get('disabilityFormControl')
        ?.updateValueAndValidity();
      this.myFormAPASubscription
        .get('medexpFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.nonlifeapaservice.oneLakhTenLkahValidator(),
          ])
        );
      this.myFormAPASubscription
        .get('medexpFormControl')
        ?.updateValueAndValidity();
      this.myFormAPASubscription
        .get('effdateFormControl')
        ?.setValidators([Validators.required]);
      this.myFormAPASubscription
        .get('effdateFormControl')
        ?.updateValueAndValidity();
      this.myFormAPASubscription
        .get('personalaccinsFormControl')
        ?.setValidators([Validators.required]);
      this.myFormAPASubscription
        .get('personalaccinsFormControl')
        ?.updateValueAndValidity();
      this.myFormAPASubscription
        .get('terminationFormControl')
        ?.setValidators([Validators.required]);
      this.myFormAPASubscription
        .get('terminationFormControl')
        ?.updateValueAndValidity();
      this.myFormAPASubscription
        .get('reasonFormControl')
        ?.setValidators([Validators.required]);
      this.myFormAPASubscription
        .get('reasonFormControl')
        ?.updateValueAndValidity();
    } else if (
      this.professionalselection == 'No' &&
      this.illnessselection == 'Yes'
    ) {
      this.myFormAPASubscription
        .get('deathFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormAPASubscription
        .get('deathFormControl')
        ?.updateValueAndValidity();
      this.myFormAPASubscription
        .get('disabilityFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormAPASubscription
        .get('disabilityFormControl')
        ?.updateValueAndValidity();
      this.myFormAPASubscription
        .get('medexpFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormAPASubscription
        .get('medexpFormControl')
        ?.updateValueAndValidity();
      this.myFormAPASubscription
        .get('effdateFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormAPASubscription
        .get('effdateFormControl')
        ?.updateValueAndValidity();
      this.myFormAPASubscription
        .get('personalaccinsFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormAPASubscription
        .get('personalaccinsFormControl')
        ?.updateValueAndValidity();
      this.myFormAPASubscription
        .get('terminationFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormAPASubscription
        .get('terminationFormControl')
        ?.updateValueAndValidity();

      this.myFormAPASubscription
        .get('illnessFormControl')
        ?.updateValueAndValidity();
      this.myFormAPASubscription
        .get('reasonFormControl')
        ?.updateValueAndValidity();
      alert(
        'For cases of serious or chronic illnesses or Permanent or Total Disability, a client advisor will contact you to finalize your request'
      );
      this.router.navigate(['/Quotes/GetQuote']);
    }
  }

  onInsuranceChange(value: string) {
    this.insuranceselection = value;

    if (
      this.professionalselection == 'No' &&
      this.illnessselection == 'No' &&
      this.insuranceselection == 'Yes'
    ) {
      this.myFormAPASubscription
        .get('terminationFormControl')
        ?.setValidators([Validators.required]);
      this.myFormAPASubscription
        .get('terminationFormControl')
        ?.updateValueAndValidity();
      this.myFormAPASubscription
        .get('reasonFormControl')
        ?.setValidators([Validators.required]);
      this.myFormAPASubscription
        .get('reasonFormControl')
        ?.updateValueAndValidity();
    } else if (
      this.professionalselection == 'No' &&
      this.illnessselection == 'No' &&
      this.insuranceselection == 'No'
    ) {
      this.myFormAPASubscription
        .get('terminationFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormAPASubscription
        .get('terminationFormControl')
        ?.updateValueAndValidity();
      this.myFormAPASubscription
        .get('reasonFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormAPASubscription
        .get('reasonFormControl')
        ?.updateValueAndValidity();
    }
  }

  onTerminationChange(value: string) {
    this.reasonselection = value;

    if (
      this.professionalselection == 'No' &&
      this.illnessselection == 'No' &&
      this.insuranceselection == 'Yes' &&
      this.reasonselection == 'Yes'
    ) {
    } else if (
      this.professionalselection == 'No' &&
      this.illnessselection == 'No' &&
      this.insuranceselection == 'Yes' &&
      this.reasonselection == 'No'
    ) {
      this.myFormAPASubscription
        .get('reasonFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormAPASubscription
        .get('reasonFormControl')
        ?.updateValueAndValidity();
    }
  }

  async onSubmit() {
    if (this.myFormAPASubscription.valid) {
      this.agentDtls = JSON.parse(sessionStorage.getItem('agentdetails') || '');

      this.apaQuoteCalcReq.agentEmail = this.agentDtls.email;
      if (sessionStorage.getItem('getquotecustomeremail') != null) {
        this.apaQuoteCalcReq.customerEmail =
          sessionStorage.getItem('getquotecustomeremail') || '';
        this.apaQuoteCalcReq.inputsAPAObj.email =
          sessionStorage.getItem('getquotecustomeremail') || '';
      } else if (sessionStorage.getItem('getquotecustomeremail') == null) {
        this.agentDtls = JSON.parse(
          sessionStorage.getItem('agentdetails') || ''
        );
        this.apaQuoteCalcReq.customerEmail = this.agentDtls.email;
        this.apaQuoteCalcReq.inputsAPAObj.email = this.agentDtls.email;
      }

      this.apaQuoteCalcReq.inputsAPAObj.dateofBirth =
        this.CustomerService.getDob();

      this.apaQuoteCalcReq.inputsAPAObj.mainActivity =
        this.myFormAPASubscription.value.primaryactFormControl;

      if (
        this.myFormAPASubscription.value.manualworkFormControl ==
        'None even occasional'
      ) {
        this.apaQuoteCalcReq.inputsAPAObj.categorySP =
          SocioProfessionalCategory.CLASS1;
      } else if (
        this.myFormAPASubscription.value.manualworkFormControl == 'Occasional'
      ) {
        this.apaQuoteCalcReq.inputsAPAObj.categorySP =
          SocioProfessionalCategory.CLASS2;
      } else if (
        this.myFormAPASubscription.value.manualworkFormControl ==
        'With heavy mechanical tools'
      ) {
        this.apaQuoteCalcReq.inputsAPAObj.categorySP =
          SocioProfessionalCategory.CLASS3;
      } else if (
        this.myFormAPASubscription.value.manualworkFormControl ==
        'With heavy tools, explosives, scaffolding, crane'
      ) {
        this.apaQuoteCalcReq.inputsAPAObj.categorySP =
          SocioProfessionalCategory.CLASS4;
      }

      let prosportFormControl: boolean = false;
      if (this.myFormAPASubscription.value.prosportFormControl == 'No') {
        prosportFormControl = false;
        this.apaQuoteCalcReq.inputsAPAObj.manualWork =
          this.myFormAPASubscription.value.illnessFormControl;
        var number = Number(
          this.myFormAPASubscription.value.deathFormControl.replace(
            /[^0-9\.]+/g,
            ''
          )
        );
        this.apaQuoteCalcReq.inputsAPAObj.deathCapital = number;
        var number = Number(
          this.myFormAPASubscription.value.disabilityFormControl.replace(
            /[^0-9\.]+/g,
            ''
          )
        );
        this.apaQuoteCalcReq.inputsAPAObj.disabilityCapital = number;
        var number = Number(
          this.myFormAPASubscription.value.medexpFormControl.replace(
            /[^0-9\.]+/g,
            ''
          )
        );
        this.apaQuoteCalcReq.inputsAPAObj.medicalFees = number;
        this.apaQuoteCalcReq.inputsAPAObj.effectiveDate =
          this.myFormAPASubscription.value.effdateFormControl;
        this.apaQuoteCalcReq.inputsAPAObj.historiqueCouverture =
          this.myFormAPASubscription.value.personalaccinsFormControl;
      } else if (
        this.myFormAPASubscription.value.prosportFormControl == 'Yes'
      ) {
        prosportFormControl = true;
        this.apaQuoteCalcReq.inputsAPAObj.deathCapital = 0;
        this.apaQuoteCalcReq.inputsAPAObj.disabilityCapital = 0;
        this.apaQuoteCalcReq.inputsAPAObj.medicalFees = 0;
        this.apaQuoteCalcReq.inputsAPAObj.effectiveDate = '';
        this.apaQuoteCalcReq.inputsAPAObj.historiqueCouverture = false;
      }
      this.apaQuoteCalcReq.inputsAPAObj.sportPratice = prosportFormControl;

      let illnessFormControl: boolean = false;
      if (this.myFormAPASubscription.value.illnessFormControl == 'No') {
        illnessFormControl = false;
        var number = Number(
          this.myFormAPASubscription.value.deathFormControl.replace(
            /[^0-9\.]+/g,
            ''
          )
        );
        this.apaQuoteCalcReq.inputsAPAObj.deathCapital = number;
        var number = Number(
          this.myFormAPASubscription.value.disabilityFormControl.replace(
            /[^0-9\.]+/g,
            ''
          )
        );
        this.apaQuoteCalcReq.inputsAPAObj.disabilityCapital = number;
        var number = Number(
          this.myFormAPASubscription.value.medexpFormControl.replace(
            /[^0-9\.]+/g,
            ''
          )
        );
        this.apaQuoteCalcReq.inputsAPAObj.medicalFees = number;
        this.apaQuoteCalcReq.inputsAPAObj.effectiveDate =
          this.myFormAPASubscription.value.effdateFormControl;
        this.apaQuoteCalcReq.inputsAPAObj.historiqueCouverture =
          this.myFormAPASubscription.value.personalaccinsFormControl;
      } else if (this.myFormAPASubscription.value.illnessFormControl == 'Yes') {
        illnessFormControl = true;
        this.apaQuoteCalcReq.inputsAPAObj.deathCapital = 0;
        this.apaQuoteCalcReq.inputsAPAObj.disabilityCapital = 0;
        this.apaQuoteCalcReq.inputsAPAObj.medicalFees = 0;
        this.apaQuoteCalcReq.inputsAPAObj.effectiveDate = '';
        this.apaQuoteCalcReq.inputsAPAObj.historiqueCouverture = false;
      }
      this.apaQuoteCalcReq.inputsAPAObj.manualWork = illnessFormControl;

      let personalaccinsFormControl: boolean = false;
      if (this.myFormAPASubscription.value.personalaccinsFormControl == 'Yes') {
        personalaccinsFormControl = true;
        this.apaQuoteCalcReq.inputsAPAObj.resiliationContrat =
          this.myFormAPASubscription.value.terminationFormControl;
      } else if (
        this.myFormAPASubscription.value.personalaccinsFormControl == 'No'
      ) {
        personalaccinsFormControl = false;
        this.apaQuoteCalcReq.inputsAPAObj.raisonresiliation =
          ReasonForAPAInsuCancelation.DEFAULT.toString();
      }
      this.apaQuoteCalcReq.inputsAPAObj.historiqueCouverture =
        personalaccinsFormControl;

      let terminationFormControl: boolean = false;
      if (this.myFormAPASubscription.value.terminationFormControl == 'Yes') {
        terminationFormControl = true;
        if (
          this.myFormAPASubscription.value.reasonFormControl ==
          'Significant loss experience'
        ) {
          this.apaQuoteCalcReq.inputsAPAObj.raisonresiliation =
            ReasonForAPAInsuCancelation.RAISON1.toString();
        } else if (
          this.myFormAPASubscription.value.reasonFormControl ==
          'Aggravation of risk'
        ) {
          this.apaQuoteCalcReq.inputsAPAObj.raisonresiliation =
            ReasonForAPAInsuCancelation.RAISON2.toString();
        } else if (
          this.myFormAPASubscription.value.reasonFormControl ==
          'Change of domicile'
        ) {
          this.apaQuoteCalcReq.inputsAPAObj.raisonresiliation =
            ReasonForAPAInsuCancelation.RAISON3.toString();
        } else if (
          this.myFormAPASubscription.value.reasonFormControl ==
          'Change of activity'
        ) {
          this.apaQuoteCalcReq.inputsAPAObj.raisonresiliation =
            ReasonForAPAInsuCancelation.RAISON4.toString();
        } else if (
          this.myFormAPASubscription.value.reasonFormControl ==
          'Disappearance of the insured risk'
        ) {
          this.apaQuoteCalcReq.inputsAPAObj.raisonresiliation =
            ReasonForAPAInsuCancelation.RAISON5.toString();
        }
      } else if (
        this.myFormAPASubscription.value.terminationFormControl == 'No'
      ) {
        terminationFormControl = false;
        this.apaQuoteCalcReq.inputsAPAObj.raisonresiliation =
          ReasonForAPAInsuCancelation.DEFAULT.toString();
      }

      this.apaQuoteCalcReq.inputsAPAObj.resiliationContrat =
        terminationFormControl;

      let effdt: Date = this.myFormAPASubscription.value.effdateFormControl;
      this.apaQuoteCalcReq.inputsAPAObj.effectiveDate =
        this.datepipe.transform(effdt, 'yyyy-MM-dd') || '';
    }

    (
      await this.nonlifeapaservice.NonLifeQuoteCalcApa(this.apaQuoteCalcReq)
    ).subscribe(async (data) => {
      this.apaQuoteCalcResp = data;

      await this.nonlifeapaservice.setAPASubDetails(this.apaQuoteCalcResp);
      this.aftersubmit.emit(true);
    });

    this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.mainActivity =
      this.myFormAPASubscription.value.primaryactFormControl;

    if (
      this.myFormAPASubscription.value.manualworkFormControl ==
      'None even occasional'
    ) {
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.categorySP =
        SocioProfessionalCategory.CLASS1;
    } else if (
      this.myFormAPASubscription.value.manualworkFormControl == 'Occasional'
    ) {
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.categorySP =
        SocioProfessionalCategory.CLASS2;
    } else if (
      this.myFormAPASubscription.value.manualworkFormControl ==
      'With heavy mechanical tools'
    ) {
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.categorySP =
        SocioProfessionalCategory.CLASS3;
    } else if (
      this.myFormAPASubscription.value.manualworkFormControl ==
      'With heavy tools, explosives, scaffolding, crane'
    ) {
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.categorySP =
        SocioProfessionalCategory.CLASS4;
    }

    let prosportFormControl: boolean = false;
    if (this.myFormAPASubscription.value.prosportFormControl == 'No') {
      prosportFormControl = false;
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.manualWork =
        this.myFormAPASubscription.value.illnessFormControl;
      var number = Number(
        this.myFormAPASubscription.value.deathFormControl.replace(
          /[^0-9\.]+/g,
          ''
        )
      );
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.deathCapital =
        number;
      var number = Number(
        this.myFormAPASubscription.value.disabilityFormControl.replace(
          /[^0-9\.]+/g,
          ''
        )
      );
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.disabilityCapital =
        number;
      var number = Number(
        this.myFormAPASubscription.value.medexpFormControl.replace(
          /[^0-9\.]+/g,
          ''
        )
      );
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.medicalFees =
        number;
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.effectiveDate =
        this.myFormAPASubscription.value.effdateFormControl;
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.historiqueCouverture =
        this.myFormAPASubscription.value.personalaccinsFormControl;
    } else if (this.myFormAPASubscription.value.prosportFormControl == 'Yes') {
      prosportFormControl = true;
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.deathCapital = 0;
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.disabilityCapital = 0;
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.medicalFees = 0;
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.effectiveDate =
        '';
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.historiqueCouverture =
        false;
    }

    this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.sportPratice =
      prosportFormControl;

    let illnessFormControl: boolean = false;
    if (this.myFormAPASubscription.value.illnessFormControl == 'No') {
      illnessFormControl = false;
      var number = Number(
        this.myFormAPASubscription.value.deathFormControl.replace(
          /[^0-9\.]+/g,
          ''
        )
      );
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.deathCapital =
        number;
      var number = Number(
        this.myFormAPASubscription.value.disabilityFormControl.replace(
          /[^0-9\.]+/g,
          ''
        )
      );
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.disabilityCapital =
        number;
      var number = Number(
        this.myFormAPASubscription.value.medexpFormControl.replace(
          /[^0-9\.]+/g,
          ''
        )
      );
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.medicalFees =
        number;
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.effectiveDate =
        this.myFormAPASubscription.value.effdateFormControl;
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.historiqueCouverture =
        this.myFormAPASubscription.value.personalaccinsFormControl;
    } else if (this.myFormAPASubscription.value.illnessFormControl == 'Yes') {
      illnessFormControl = true;
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.deathCapital = 0;
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.disabilityCapital = 0;
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.medicalFees = 0;
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.effectiveDate =
        '';
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.historiqueCouverture =
        false;
    }
    this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.manualWork =
      illnessFormControl;

    let personalaccinsFormControl: boolean = false;
    if (this.myFormAPASubscription.value.personalaccinsFormControl == 'Yes') {
      personalaccinsFormControl = true;
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.resiliationContrat =
        this.myFormAPASubscription.value.terminationFormControl;
    } else if (
      this.myFormAPASubscription.value.personalaccinsFormControl == 'No'
    ) {
      personalaccinsFormControl = false;
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.raisonresiliation =
        ReasonForAPAInsuCancelation.DEFAULT.toString();
    }
    this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.historiqueCouverture =
      personalaccinsFormControl;

    let terminationFormControl: boolean = false;
    if (this.myFormAPASubscription.value.terminationFormControl == 'Yes') {
      terminationFormControl = true;
      if (
        this.myFormAPASubscription.value.reasonFormControl ==
        'Significant loss experience'
      ) {
        this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.raisonresiliation =
          ReasonForAPAInsuCancelation.RAISON1.toString();
      } else if (
        this.myFormAPASubscription.value.reasonFormControl ==
        'Aggravation of risk'
      ) {
        this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.raisonresiliation =
          ReasonForAPAInsuCancelation.RAISON2.toString();
      } else if (
        this.myFormAPASubscription.value.reasonFormControl ==
        'Change of domicile'
      ) {
        this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.raisonresiliation =
          ReasonForAPAInsuCancelation.RAISON3.toString();
      } else if (
        this.myFormAPASubscription.value.reasonFormControl ==
        'Change of activity'
      ) {
        this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.raisonresiliation =
          ReasonForAPAInsuCancelation.RAISON4.toString();
      } else if (
        this.myFormAPASubscription.value.reasonFormControl ==
        'Disappearance of the insured risk'
      ) {
        this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.raisonresiliation =
          ReasonForAPAInsuCancelation.RAISON5.toString();
      }
    } else if (
      this.myFormAPASubscription.value.terminationFormControl == 'No'
    ) {
      terminationFormControl = false;
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.raisonresiliation =
        ReasonForAPAInsuCancelation.DEFAULT.toString();
    }

    this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.resiliationContrat =
      terminationFormControl;

    let effdt: Date = this.myFormAPASubscription.value.effdateFormControl;
    this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.effectiveDate =
      this.datepipe.transform(effdt, 'yyyy-MM-dd') || '';
    this.nonlifeapaservice.setSaveQuote(this.saveApaQuoteCalcValuesReq);
  }
}
