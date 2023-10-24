import { UserService } from '&app/@core/services/user-service';
import { UserModels } from '&app/@shares';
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
import {
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { DateAdapter } from '@angular/material/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { StandartDialogComponent } from '../standart-dialog/standart-dialog.component';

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
  agentDtls: UserModels;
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

  aPASubscriptionForms: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private datepipe: DatePipe,
    private nonlifeapaservice: NonlifequotecalcapaServiceService,
    private currencypipe: CurrencyPipe,
    private CustomerService: CustomerServiceService,
    private dateAdapter: DateAdapter<Date>,
    private userService: UserService,
    public dialog: MatDialog
  ) {
    this.dateAdapter.setLocale('en-GB');
  }

  ngOnInit() {
    this.handleFormAPASubscription();
    this.agentDtls = this.userService.getUserInfos();

    this.handeFormInitialisation();
  }

  handeFormInitialisation() {
    this.minDate = new Date();
    this.minDate.setDate(this.minDate.getDate() + 1);
    this.aPASubscriptionForms.patchValue({
      effdateFormControl: this.minDate,
    });

    this.aPASubscriptionForms.valueChanges.subscribe((selectedValue) => {
      if (this.aPASubscriptionForms.valid) {
        this.inputChanged.emit(true);
      } else {
        this.inputChanged.emit(false);
      }
    });

    this.aPASubscriptionForms.valueChanges.subscribe((form) => {
      if (form.deathFormControl) {
        this.aPASubscriptionForms.patchValue(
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
        this.aPASubscriptionForms.patchValue(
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
        this.aPASubscriptionForms.patchValue(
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
    this.aPASubscriptionForms.patchValue({
      prosportFormControl:"No"
    })
  }

  handleFormAPASubscription() {
    this.aPASubscriptionForms = this.formBuilder.group({
      primaryactFormControl: ['', Validators.required],
      manualworkFormControl: ['', Validators.required],
      prosportFormControl: ['' ],
      illnessFormControl: [''],
      deathFormControl: [''],
      disabilityFormControl: [''],
      medexpFormControl: [''],
      effdateFormControl: [''],
      personalaccinsFormControl: [''],
      terminationFormControl: [''],
      reasonFormControl: [''],
    });
  }

  onProChange(value: string) {
    this.professionalselection = value;

    if (this.professionalselection === 'No') {
    
      this.aPASubscriptionForms
        .get('deathFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.nonlifeapaservice.tenLakhFiveCroreValidator(),
          ])
        );

      this.aPASubscriptionForms
        .get('deathFormControl')
        ?.updateValueAndValidity();
      this.aPASubscriptionForms
        .get('disabilityFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.nonlifeapaservice.tenLakhFiveCroreValidator(),
          ])
        );
      this.aPASubscriptionForms
        .get('disabilityFormControl')
        ?.updateValueAndValidity();
      this.aPASubscriptionForms
        .get('medexpFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.nonlifeapaservice.oneLakhTenLkahValidator(),
          ])
        );
    
    } 
    else if (this.professionalselection === 'Yes') {
    
      const dialogRef=  this.dialog.open(StandartDialogComponent,{ disableClose: true });
      dialogRef.afterClosed().subscribe(result => {
    
        if(result){
          this.router.navigate(['/Quotes/GetQuote']);
        }else{
          this.aPASubscriptionForms.patchValue({
            prosportFormControl:"No"
          })
        }
      });
  
    }     
  }

  onIllnessChange(value: string) {
    this.illnessselection = value;

    if (this.professionalselection == 'No' && this.illnessselection == 'No') {
      this.aPASubscriptionForms
        .get('deathFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.nonlifeapaservice.tenLakhFiveCroreValidator(),
          ])
        );
      this.aPASubscriptionForms
        .get('deathFormControl')
        ?.updateValueAndValidity();
      this.aPASubscriptionForms
        .get('disabilityFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.nonlifeapaservice.tenLakhFiveCroreValidator(),
          ])
        );
      this.aPASubscriptionForms
        .get('disabilityFormControl')
        ?.updateValueAndValidity();
      this.aPASubscriptionForms
        .get('medexpFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.nonlifeapaservice.oneLakhTenLkahValidator(),
          ])
        );
      this.aPASubscriptionForms
        .get('medexpFormControl')
        ?.updateValueAndValidity();
      this.aPASubscriptionForms
        .get('effdateFormControl')
        ?.setValidators([Validators.required]);
      this.aPASubscriptionForms
        .get('effdateFormControl')
        ?.updateValueAndValidity();
      this.aPASubscriptionForms
        .get('personalaccinsFormControl')
        ?.setValidators([Validators.required]);
      this.aPASubscriptionForms
        .get('personalaccinsFormControl')
        ?.updateValueAndValidity();
      this.aPASubscriptionForms
        .get('terminationFormControl')
        ?.setValidators([Validators.required]);
      this.aPASubscriptionForms
        .get('terminationFormControl')
        ?.updateValueAndValidity();
      this.aPASubscriptionForms
        .get('reasonFormControl')
        ?.setValidators([Validators.required]);
      this.aPASubscriptionForms
        .get('reasonFormControl')
        ?.updateValueAndValidity();
    } else if (
      this.professionalselection == 'No' &&
      this.illnessselection == 'Yes'
    ) {
      this.aPASubscriptionForms
        .get('deathFormControl')
        ?.removeValidators([Validators.required]);
      this.aPASubscriptionForms
        .get('deathFormControl')
        ?.updateValueAndValidity();
      this.aPASubscriptionForms
        .get('disabilityFormControl')
        ?.removeValidators([Validators.required]);
      this.aPASubscriptionForms
        .get('disabilityFormControl')
        ?.updateValueAndValidity();
      this.aPASubscriptionForms
        .get('medexpFormControl')
        ?.removeValidators([Validators.required]);
      this.aPASubscriptionForms
        .get('medexpFormControl')
        ?.updateValueAndValidity();
      this.aPASubscriptionForms
        .get('effdateFormControl')
        ?.removeValidators([Validators.required]);
      this.aPASubscriptionForms
        .get('effdateFormControl')
        ?.updateValueAndValidity();
      this.aPASubscriptionForms
        .get('personalaccinsFormControl')
        ?.removeValidators([Validators.required]);
      this.aPASubscriptionForms
        .get('personalaccinsFormControl')
        ?.updateValueAndValidity();
      this.aPASubscriptionForms
        .get('terminationFormControl')
        ?.removeValidators([Validators.required]);
      this.aPASubscriptionForms
        .get('terminationFormControl')
        ?.updateValueAndValidity();

      this.aPASubscriptionForms
        .get('illnessFormControl')
        ?.updateValueAndValidity();
      this.aPASubscriptionForms
        .get('reasonFormControl')
        ?.updateValueAndValidity();
      // alert(
      //   'For cases of serious or chronic illnesses or Permanent or Total Disability, a client advisor will contact you to finalize your request'
      // );
      // this.router.navigate(['/Quotes/GetQuote']);
    }
  }

  onInsuranceChange(value: string) {
    this.insuranceselection = value;

    if (
      this.professionalselection == 'No' &&
      this.illnessselection == 'No' &&
      this.insuranceselection == 'Yes'
    ) {
      this.aPASubscriptionForms
        .get('terminationFormControl')
        ?.setValidators([Validators.required]);
      this.aPASubscriptionForms
        .get('terminationFormControl')
        ?.updateValueAndValidity();
      this.aPASubscriptionForms
        .get('reasonFormControl')
        ?.setValidators([Validators.required]);
      this.aPASubscriptionForms
        .get('reasonFormControl')
        ?.updateValueAndValidity();
    } else if (
      this.professionalselection == 'No' &&
      this.illnessselection == 'No' &&
      this.insuranceselection == 'No'
    ) {
      this.aPASubscriptionForms
        .get('terminationFormControl')
        ?.removeValidators([Validators.required]);
      this.aPASubscriptionForms
        .get('terminationFormControl')
        ?.updateValueAndValidity();
      this.aPASubscriptionForms
        .get('reasonFormControl')
        ?.removeValidators([Validators.required]);
      this.aPASubscriptionForms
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
      this.aPASubscriptionForms
        .get('reasonFormControl')
        ?.removeValidators([Validators.required]);
      this.aPASubscriptionForms
        .get('reasonFormControl')
        ?.updateValueAndValidity();
    }
  }

  async onSubmit() {
    if (this.aPASubscriptionForms.valid) {
      this.apaQuoteCalcReq.agentEmail = this.agentDtls.nameid;
      if (sessionStorage.getItem('getquotecustomeremail') != null) {
        this.apaQuoteCalcReq.customerEmail =
          sessionStorage.getItem('getquotecustomeremail') || '';
        this.apaQuoteCalcReq.inputsAPAObj.email =
          sessionStorage.getItem('getquotecustomeremail') || '';
      } else if (sessionStorage.getItem('getquotecustomeremail') == null) {
        this.apaQuoteCalcReq.customerEmail = this.agentDtls.nameid;
        this.apaQuoteCalcReq.inputsAPAObj.email = this.agentDtls.nameid;
      }

      this.apaQuoteCalcReq.inputsAPAObj.dateofBirth =
        this.CustomerService.getDob();

      this.apaQuoteCalcReq.inputsAPAObj.mainActivity =
        this.aPASubscriptionForms.value.primaryactFormControl;

      if (
        this.aPASubscriptionForms.value.manualworkFormControl ==
        'None even occasional'
      ) {
        this.apaQuoteCalcReq.inputsAPAObj.categorySP =
          SocioProfessionalCategory.CLASS1;
      } else if (
        this.aPASubscriptionForms.value.manualworkFormControl == 'Occasional'
      ) {
        this.apaQuoteCalcReq.inputsAPAObj.categorySP =
          SocioProfessionalCategory.CLASS2;
      } else if (
        this.aPASubscriptionForms.value.manualworkFormControl ==
        'With heavy mechanical tools'
      ) {
        this.apaQuoteCalcReq.inputsAPAObj.categorySP =
          SocioProfessionalCategory.CLASS3;
      } else if (
        this.aPASubscriptionForms.value.manualworkFormControl ==
        'With heavy tools, explosives, scaffolding, crane'
      ) {
        this.apaQuoteCalcReq.inputsAPAObj.categorySP =
          SocioProfessionalCategory.CLASS4;
      }

      let prosportFormControl: boolean = false;
      if (this.aPASubscriptionForms.value.prosportFormControl == 'No') {
        prosportFormControl = false;
        this.apaQuoteCalcReq.inputsAPAObj.manualWork =
          this.aPASubscriptionForms.value.illnessFormControl;
        var number = Number(
          this.aPASubscriptionForms.value.deathFormControl.replace(
            /[^0-9\.]+/g,
            ''
          )
        );
        this.apaQuoteCalcReq.inputsAPAObj.deathCapital = number;
        var number = Number(
          this.aPASubscriptionForms.value.disabilityFormControl.replace(
            /[^0-9\.]+/g,
            ''
          )
        );
        this.apaQuoteCalcReq.inputsAPAObj.disabilityCapital = number;
        var number = Number(
          this.aPASubscriptionForms.value.medexpFormControl.replace(
            /[^0-9\.]+/g,
            ''
          )
        );
        this.apaQuoteCalcReq.inputsAPAObj.medicalFees = number;
        this.apaQuoteCalcReq.inputsAPAObj.effectiveDate =
          this.aPASubscriptionForms.value.effdateFormControl;
        this.apaQuoteCalcReq.inputsAPAObj.historiqueCouverture =
          this.aPASubscriptionForms.value.personalaccinsFormControl;
      } else if (this.aPASubscriptionForms.value.prosportFormControl == 'Yes') {
        prosportFormControl = true;
        this.apaQuoteCalcReq.inputsAPAObj.deathCapital = 0;
        this.apaQuoteCalcReq.inputsAPAObj.disabilityCapital = 0;
        this.apaQuoteCalcReq.inputsAPAObj.medicalFees = 0;
        this.apaQuoteCalcReq.inputsAPAObj.effectiveDate = '';
        this.apaQuoteCalcReq.inputsAPAObj.historiqueCouverture = false;
      }
      this.apaQuoteCalcReq.inputsAPAObj.sportPratice = prosportFormControl;

      let illnessFormControl: boolean = false;
      if (this.aPASubscriptionForms.value.illnessFormControl == 'No') {
        illnessFormControl = false;
        var number = Number(
          this.aPASubscriptionForms.value.deathFormControl.replace(
            /[^0-9\.]+/g,
            ''
          )
        );
        this.apaQuoteCalcReq.inputsAPAObj.deathCapital = number;
        var number = Number(
          this.aPASubscriptionForms.value.disabilityFormControl.replace(
            /[^0-9\.]+/g,
            ''
          )
        );
        this.apaQuoteCalcReq.inputsAPAObj.disabilityCapital = number;
        var number = Number(
          this.aPASubscriptionForms.value.medexpFormControl.replace(
            /[^0-9\.]+/g,
            ''
          )
        );
        this.apaQuoteCalcReq.inputsAPAObj.medicalFees = number;
        this.apaQuoteCalcReq.inputsAPAObj.effectiveDate =
          this.aPASubscriptionForms.value.effdateFormControl;
        this.apaQuoteCalcReq.inputsAPAObj.historiqueCouverture =
          this.aPASubscriptionForms.value.personalaccinsFormControl;
      } else if (this.aPASubscriptionForms.value.illnessFormControl == 'Yes') {
        illnessFormControl = true;
        this.apaQuoteCalcReq.inputsAPAObj.deathCapital = 0;
        this.apaQuoteCalcReq.inputsAPAObj.disabilityCapital = 0;
        this.apaQuoteCalcReq.inputsAPAObj.medicalFees = 0;
        this.apaQuoteCalcReq.inputsAPAObj.effectiveDate = '';
        this.apaQuoteCalcReq.inputsAPAObj.historiqueCouverture = false;
      }
      this.apaQuoteCalcReq.inputsAPAObj.manualWork = illnessFormControl;

      let personalaccinsFormControl: boolean = false;
      if (this.aPASubscriptionForms.value.personalaccinsFormControl == 'Yes') {
        personalaccinsFormControl = true;
        this.apaQuoteCalcReq.inputsAPAObj.resiliationContrat =
          this.aPASubscriptionForms.value.terminationFormControl;
      } else if (
        this.aPASubscriptionForms.value.personalaccinsFormControl == 'No'
      ) {
        personalaccinsFormControl = false;
        this.apaQuoteCalcReq.inputsAPAObj.raisonresiliation =
          ReasonForAPAInsuCancelation.DEFAULT.toString();
      }
      this.apaQuoteCalcReq.inputsAPAObj.historiqueCouverture =
        personalaccinsFormControl;

      let terminationFormControl: boolean = false;
      if (this.aPASubscriptionForms.value.terminationFormControl == 'Yes') {
        terminationFormControl = true;
        if (
          this.aPASubscriptionForms.value.reasonFormControl ==
          'Significant loss experience'
        ) {
          this.apaQuoteCalcReq.inputsAPAObj.raisonresiliation =
            ReasonForAPAInsuCancelation.RAISON1.toString();
        } else if (
          this.aPASubscriptionForms.value.reasonFormControl ==
          'Aggravation of risk'
        ) {
          this.apaQuoteCalcReq.inputsAPAObj.raisonresiliation =
            ReasonForAPAInsuCancelation.RAISON2.toString();
        } else if (
          this.aPASubscriptionForms.value.reasonFormControl ==
          'Change of domicile'
        ) {
          this.apaQuoteCalcReq.inputsAPAObj.raisonresiliation =
            ReasonForAPAInsuCancelation.RAISON3.toString();
        } else if (
          this.aPASubscriptionForms.value.reasonFormControl ==
          'Change of activity'
        ) {
          this.apaQuoteCalcReq.inputsAPAObj.raisonresiliation =
            ReasonForAPAInsuCancelation.RAISON4.toString();
        } else if (
          this.aPASubscriptionForms.value.reasonFormControl ==
          'Disappearance of the insured risk'
        ) {
          this.apaQuoteCalcReq.inputsAPAObj.raisonresiliation =
            ReasonForAPAInsuCancelation.RAISON5.toString();
        }
      } else if (
        this.aPASubscriptionForms.value.terminationFormControl == 'No'
      ) {
        terminationFormControl = false;
        this.apaQuoteCalcReq.inputsAPAObj.raisonresiliation =
          ReasonForAPAInsuCancelation.DEFAULT.toString();
      }

      this.apaQuoteCalcReq.inputsAPAObj.resiliationContrat =
        terminationFormControl;

      let effdt: Date = this.aPASubscriptionForms.value.effdateFormControl;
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
      this.aPASubscriptionForms.value.primaryactFormControl;

    if (
      this.aPASubscriptionForms.value.manualworkFormControl ==
      'None even occasional'
    ) {
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.categorySP =
        SocioProfessionalCategory.CLASS1;
    } else if (
      this.aPASubscriptionForms.value.manualworkFormControl == 'Occasional'
    ) {
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.categorySP =
        SocioProfessionalCategory.CLASS2;
    } else if (
      this.aPASubscriptionForms.value.manualworkFormControl ==
      'With heavy mechanical tools'
    ) {
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.categorySP =
        SocioProfessionalCategory.CLASS3;
    } else if (
      this.aPASubscriptionForms.value.manualworkFormControl ==
      'With heavy tools, explosives, scaffolding, crane'
    ) {
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.categorySP =
        SocioProfessionalCategory.CLASS4;
    }

    let prosportFormControl: boolean = false;
    if (this.aPASubscriptionForms.value.prosportFormControl == 'No') {
      prosportFormControl = false;
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.manualWork =
        this.aPASubscriptionForms.value.illnessFormControl;
      var number = Number(
        this.aPASubscriptionForms.value.deathFormControl.replace(
          /[^0-9\.]+/g,
          ''
        )
      );
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.deathCapital =
        number;
      var number = Number(
        this.aPASubscriptionForms.value.disabilityFormControl.replace(
          /[^0-9\.]+/g,
          ''
        )
      );
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.disabilityCapital =
        number;
      var number = Number(
        this.aPASubscriptionForms.value.medexpFormControl.replace(
          /[^0-9\.]+/g,
          ''
        )
      );
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.medicalFees =
        number;
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.effectiveDate =
        this.aPASubscriptionForms.value.effdateFormControl;
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.historiqueCouverture =
        this.aPASubscriptionForms.value.personalaccinsFormControl;
    } else if (this.aPASubscriptionForms.value.prosportFormControl == 'Yes') {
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
    if (this.aPASubscriptionForms.value.illnessFormControl == 'No') {
      illnessFormControl = false;
      var number = Number(
        this.aPASubscriptionForms.value.deathFormControl.replace(
          /[^0-9\.]+/g,
          ''
        )
      );
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.deathCapital =
        number;
      var number = Number(
        this.aPASubscriptionForms.value.disabilityFormControl.replace(
          /[^0-9\.]+/g,
          ''
        )
      );
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.disabilityCapital =
        number;
      var number = Number(
        this.aPASubscriptionForms.value.medexpFormControl.replace(
          /[^0-9\.]+/g,
          ''
        )
      );
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.medicalFees =
        number;
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.effectiveDate =
        this.aPASubscriptionForms.value.effdateFormControl;
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.historiqueCouverture =
        this.aPASubscriptionForms.value.personalaccinsFormControl;
    } else if (this.aPASubscriptionForms.value.illnessFormControl == 'Yes') {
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
    if (this.aPASubscriptionForms.value.personalaccinsFormControl == 'Yes') {
      personalaccinsFormControl = true;
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.resiliationContrat =
        this.aPASubscriptionForms.value.terminationFormControl;
    } else if (
      this.aPASubscriptionForms.value.personalaccinsFormControl == 'No'
    ) {
      personalaccinsFormControl = false;
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.raisonresiliation =
        ReasonForAPAInsuCancelation.DEFAULT.toString();
    }
    this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.historiqueCouverture =
      personalaccinsFormControl;

    let terminationFormControl: boolean = false;
    if (this.aPASubscriptionForms.value.terminationFormControl == 'Yes') {
      terminationFormControl = true;
      if (
        this.aPASubscriptionForms.value.reasonFormControl ==
        'Significant loss experience'
      ) {
        this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.raisonresiliation =
          ReasonForAPAInsuCancelation.RAISON1.toString();
      } else if (
        this.aPASubscriptionForms.value.reasonFormControl ==
        'Aggravation of risk'
      ) {
        this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.raisonresiliation =
          ReasonForAPAInsuCancelation.RAISON2.toString();
      } else if (
        this.aPASubscriptionForms.value.reasonFormControl ==
        'Change of domicile'
      ) {
        this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.raisonresiliation =
          ReasonForAPAInsuCancelation.RAISON3.toString();
      } else if (
        this.aPASubscriptionForms.value.reasonFormControl ==
        'Change of activity'
      ) {
        this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.raisonresiliation =
          ReasonForAPAInsuCancelation.RAISON4.toString();
      } else if (
        this.aPASubscriptionForms.value.reasonFormControl ==
        'Disappearance of the insured risk'
      ) {
        this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.raisonresiliation =
          ReasonForAPAInsuCancelation.RAISON5.toString();
      }
    } else if (this.aPASubscriptionForms.value.terminationFormControl == 'No') {
      terminationFormControl = false;
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.raisonresiliation =
        ReasonForAPAInsuCancelation.DEFAULT.toString();
    }

    this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.resiliationContrat =
      terminationFormControl;

    let effdt: Date = this.aPASubscriptionForms.value.effdateFormControl;
    this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.effectiveDate =
      this.datepipe.transform(effdt, 'yyyy-MM-dd') || '';
    this.nonlifeapaservice.setSaveQuote(this.saveApaQuoteCalcValuesReq);
  }
}
