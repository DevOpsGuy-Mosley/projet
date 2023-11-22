import { UserService } from '&app/@core/services/user-service';
import { CustomerInfos, CustomerShareService, UserModule } from '&app/@shares';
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
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormGroup, Validators } from '@angular/forms';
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
  @Output() aftersubmit: EventEmitter<boolean> = new EventEmitter<boolean>();

  minDate: Date;
  professionalselection = 'No';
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
  agentDtls: UserModule;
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

  customer: CustomerInfos;
  @Input() quoteApaForms: FormGroup;
  medicalExpensesPourcentage  = 10;
  medicalExpensesMontMax = 1000000;

  constructor(
    private router: Router,
    private datepipe: DatePipe,
    private nonlifeapaservice: NonlifequotecalcapaServiceService,
    private currencypipe: CurrencyPipe,
    private customerShareService: CustomerShareService,
    private dateAdapter: DateAdapter<Date>,
    private userService: UserService,
    public dialog: MatDialog
  ) {
    this.dateAdapter.setLocale('en-GB');
  }

  ngOnInit() {
    this.agentDtls = this.userService.getUserInfos();

    this.handeFormInitialisation();
    this.getCustomerSubscript();
  }

  getCustomerSubscript() {
    this.customerShareService.getCustomer().subscribe((currentCustomer) => {
      this.customer = currentCustomer;
    });
  }

  handeFormInitialisation() {
    this.minDate = new Date();
    this.minDate.setDate(this.minDate.getDate() + 1);

    this.quoteApaForms
        .get('aPASubscriptionForms')
        ?.patchValue({
      effdateFormControl: this.minDate,
      prosportFormControl: 'No',
    });
  }


  onProChange(value: string) {
    this.professionalselection = value;

    if (!this.isProfessionnal()) {
      this.quoteApaForms
        .get('aPASubscriptionForms')
        ?.get('deathFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.nonlifeapaservice.tenLakhFiveCroreValidator(),
          ])
        );

      this.quoteApaForms
        .get('aPASubscriptionForms')
        ?.get('deathFormControl')
        ?.updateValueAndValidity();
      this.quoteApaForms
        .get('aPASubscriptionForms')
        ?.get('disabilityFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.nonlifeapaservice.tenLakhFiveCroreValidator(),
          ])
        );

      this.quoteApaForms
        .get('aPASubscriptionForms')
        ?.get('disabilityFormControl')
        ?.updateValueAndValidity();
      this.quoteApaForms
        .get('aPASubscriptionForms')
        ?.get('medexpFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.nonlifeapaservice.oneLakhTenLkahValidator(),
          ])
        );
    } else if (this.isProfessionnal()) {
      const dialogRef = this.dialog.open(StandartDialogComponent, {
        disableClose: true,
        data:{name:'apa_profectional_alert_message'}
      });
      dialogRef.afterClosed().subscribe((result) => {
        if (result) {
          this.router.navigate(['/Quotes/GetQuote']);
        } else {
          this.quoteApaForms
        .get('aPASubscriptionForms')?.patchValue({
            prosportFormControl: 'No',
          });
        }
      });
    }
  }

  isProfessionnal() {
    return this.professionalselection === 'Yes' ? true : false;
  }

  onDeathMontChange(deathMontValue:string) {
    const deathMontValueToNumber =Number(deathMontValue)

    const medicalExpensesCaculateValue = this.handleMedicalExpensesCaculate(
      deathMontValueToNumber,
      this.medicalExpensesPourcentage
    );

    this.quoteApaForms.get('aPASubscriptionForms')?.patchValue({
      disabilityFormControl: this.currencypipe.transform(
        deathMontValue.toString().replace(/\D/g, '').replace(/^ +/, ''),
        'CAD',
        '',
        '1.0-0',
        'fr'
      ),
    });

    if(deathMontValueToNumber >= this.medicalExpensesMontMax ){
      this.quoteApaForms.get('aPASubscriptionForms')?.patchValue({
        medexpFormControl: this.currencypipe.transform(
          this.medicalExpensesMontMax
            .toString()
            .replace(/\D/g, '')
            .replace(/^ +/, ''),
          'CAD',
          '',
          '1.0-0',
          'fr'
        ),
      });
    }else{
      this.quoteApaForms.get('aPASubscriptionForms')?.patchValue({
        medexpFormControl: this.currencypipe.transform(
          medicalExpensesCaculateValue
            .toString()
            .replace(/\D/g, '')
            .replace(/^ +/, ''),
          'CAD',
          '',
          '1.0-0',
          'fr'
        ),
      });
    }
  }

  handleMedicalExpensesCaculate(deathMontValue: number, partialValue: number) {
    return deathMontValue!==null?( (partialValue / 100) * deathMontValue):0;
  }

  onIllnessChange(value: string) {
    this.illnessselection = value;

    if (!this.isProfessionnal() && this.illnessselection === 'No') {
      this.quoteApaForms.get('aPASubscriptionForms')
        ?.get('deathFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.nonlifeapaservice.tenLakhFiveCroreValidator(),
          ])
        );
        this.quoteApaForms.get('aPASubscriptionForms')?.get('deathFormControl')
        ?.updateValueAndValidity();

        this.quoteApaForms.get('aPASubscriptionForms')?.get('disabilityFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.nonlifeapaservice.tenLakhFiveCroreValidator(),
          ])
        );
        this.quoteApaForms.get('aPASubscriptionForms')?.get('disabilityFormControl')
        ?.updateValueAndValidity();
        this.quoteApaForms.get('aPASubscriptionForms')?.get('medexpFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.nonlifeapaservice.oneLakhTenLkahValidator(),
          ])
        );
        this.quoteApaForms.get('aPASubscriptionForms')?.get('medexpFormControl')
        ?.updateValueAndValidity();
        this.quoteApaForms.get('aPASubscriptionForms')?.get('effdateFormControl')
        ?.setValidators([Validators.required]);
        this.quoteApaForms.get('aPASubscriptionForms')?.get('effdateFormControl')
        ?.updateValueAndValidity();
        this.quoteApaForms.get('aPASubscriptionForms')?.get('personalaccinsFormControl')
        ?.setValidators([Validators.required]);
        this.quoteApaForms.get('aPASubscriptionForms')?.get('personalaccinsFormControl')
        ?.updateValueAndValidity();
        this.quoteApaForms.get('aPASubscriptionForms')?.get('terminationFormControl')
        ?.setValidators([Validators.required]);
        this.quoteApaForms.get('aPASubscriptionForms')?.get('terminationFormControl')
        ?.updateValueAndValidity();
        this.quoteApaForms.get('aPASubscriptionForms')?.get('reasonFormControl')
        ?.setValidators([Validators.required]);
        this.quoteApaForms.get('aPASubscriptionForms')?.get('reasonFormControl')
        ?.updateValueAndValidity();
    } else if (!this.isProfessionnal() && this.illnessselection === 'Yes') {
      this.quoteApaForms.get('aPASubscriptionForms')?.get('deathFormControl')
        ?.removeValidators([Validators.required]);
        this.quoteApaForms.get('aPASubscriptionForms')?.get('deathFormControl')
        ?.updateValueAndValidity();
        this.quoteApaForms.get('aPASubscriptionForms')?.get('disabilityFormControl')
        ?.removeValidators([Validators.required]);
        this.quoteApaForms.get('aPASubscriptionForms')?.get('disabilityFormControl')
        ?.updateValueAndValidity();
        this.quoteApaForms.get('aPASubscriptionForms')?.get('medexpFormControl')
        ?.removeValidators([Validators.required]);
        this.quoteApaForms.get('aPASubscriptionForms')?.get('medexpFormControl')
        ?.updateValueAndValidity();
        this.quoteApaForms.get('aPASubscriptionForms')?.get('effdateFormControl')
        ?.removeValidators([Validators.required]);
        this.quoteApaForms.get('aPASubscriptionForms')?.get('effdateFormControl')
        ?.updateValueAndValidity();
        this.quoteApaForms.get('aPASubscriptionForms')?.get('personalaccinsFormControl')
        ?.removeValidators([Validators.required]);
        this.quoteApaForms.get('aPASubscriptionForms')?.get('personalaccinsFormControl')
        ?.updateValueAndValidity();
        this.quoteApaForms.get('aPASubscriptionForms')?.get('terminationFormControl')
        ?.removeValidators([Validators.required]);
        this.quoteApaForms.get('aPASubscriptionForms')?.get('terminationFormControl')
        ?.updateValueAndValidity();

        this.quoteApaForms.get('aPASubscriptionForms')?.get('illnessFormControl')
        ?.updateValueAndValidity();
        this.quoteApaForms.get('aPASubscriptionForms')?.get('reasonFormControl')
        ?.updateValueAndValidity();
    
      const dialogRef = this.dialog.open(StandartDialogComponent, {
        disableClose: true,
        data:{name:'apa_chronic_illnesses_alert_message'}
      });
      dialogRef.afterClosed().subscribe((result) => {
        if (result) {
          this.router.navigate(['/Quotes/GetQuote']);
        } else {
          this.quoteApaForms
        .get('aPASubscriptionForms')?.patchValue({
            prosportFormControl: 'No',
          });
        }
      });
    }
  }

  onInsuranceChange(value: string) {
    this.insuranceselection = value;

    if (
      !this.isProfessionnal() &&
      this.illnessselection == 'No' &&
      this.insuranceselection == 'Yes'
    ) {
      this.quoteApaForms.get('aPASubscriptionForms')?.get('terminationFormControl')
        ?.setValidators([Validators.required]);
        this.quoteApaForms.get('aPASubscriptionForms')?.get('terminationFormControl')
        ?.updateValueAndValidity();
        this.quoteApaForms.get('aPASubscriptionForms')?.get('reasonFormControl')
        ?.setValidators([Validators.required]);
        this.quoteApaForms.get('aPASubscriptionForms')?.get('reasonFormControl')
        ?.updateValueAndValidity();
    } else if (
      !this.isProfessionnal() &&
      this.illnessselection == 'No' &&
      this.insuranceselection == 'No'
    ) {
      this.quoteApaForms.get('aPASubscriptionForms')?.get('terminationFormControl')
        ?.removeValidators([Validators.required]);
        this.quoteApaForms.get('aPASubscriptionForms')?.get('terminationFormControl')
        ?.updateValueAndValidity();
        this.quoteApaForms.get('aPASubscriptionForms')?.get('reasonFormControl')
        ?.removeValidators([Validators.required]);
        this.quoteApaForms.get('aPASubscriptionForms')?.get('reasonFormControl')
        ?.updateValueAndValidity();
    }
  }

  onTerminationChange(value: string) {
    this.reasonselection = value;

    if (
      !this.isProfessionnal() &&
      this.illnessselection == 'No' &&
      this.insuranceselection == 'Yes' &&
      this.reasonselection == 'Yes'
    ) {
    } else if (
      !this.isProfessionnal() &&
      this.illnessselection == 'No' &&
      this.insuranceselection == 'Yes' &&
      this.reasonselection == 'No'
    ) {
      this.quoteApaForms.get('aPASubscriptionForms')?.get('reasonFormControl')
        ?.removeValidators([Validators.required]);
        this.quoteApaForms.get('aPASubscriptionForms')?.get('reasonFormControl')
        ?.updateValueAndValidity();
    }
  }

   onSubmit() {

      this.apaQuoteCalcReq.customerEmail = this.customer.emailID;
      this.apaQuoteCalcReq.agentEmail = this.agentDtls.nameid;
      this.apaQuoteCalcReq.inputsAPAObj.email = this.customer.emailID;
      this.apaQuoteCalcReq.inputsAPAObj.dateofBirth = this.customer.dateofBirth;

      this.apaQuoteCalcReq.inputsAPAObj.mainActivity =
      this.quoteApaForms.value.aPASubscriptionForms.primaryactFormControl;

      if (
        this.quoteApaForms.value.aPASubscriptionForms.manualworkFormControl ==
        'None even occasional'
      ) {
        this.apaQuoteCalcReq.inputsAPAObj.categorySP =
          SocioProfessionalCategory.CLASS1;
      } else if (
        this.quoteApaForms.value.aPASubscriptionForms.manualworkFormControl == 'Occasional'
      ) {
        this.apaQuoteCalcReq.inputsAPAObj.categorySP =
          SocioProfessionalCategory.CLASS2;
      } else if (
        this.quoteApaForms.value.aPASubscriptionForms.manualworkFormControl ==
        'With heavy mechanical tools'
      ) {
        this.apaQuoteCalcReq.inputsAPAObj.categorySP =
          SocioProfessionalCategory.CLASS3;
      } else if (
        this.quoteApaForms.value.aPASubscriptionForms.manualworkFormControl ==
        'With heavy tools, explosives, scaffolding, crane'
      ) {
        this.apaQuoteCalcReq.inputsAPAObj.categorySP =
          SocioProfessionalCategory.CLASS4;
      }

  
let prosportFormControls=false
      if ( this.quoteApaForms.value.aPASubscriptionForms.prosportFormControl == 'No') {
    
        this.apaQuoteCalcReq.inputsAPAObj.manualWork =
        this.quoteApaForms.value.aPASubscriptionForms.illnessFormControl;
        var number = Number(
          this.quoteApaForms.value.aPASubscriptionForms.deathFormControl.replace(
            /[^0-9\.]+/g,
            ''
          )
        );
        this.apaQuoteCalcReq.inputsAPAObj.deathCapital = number;
        var number = Number(
          this.quoteApaForms.value.aPASubscriptionForms.disabilityFormControl.replace(
            /[^0-9\.]+/g,
            ''
          )
        );
        this.apaQuoteCalcReq.inputsAPAObj.disabilityCapital = number;
        var number = Number(
          this.quoteApaForms.value.aPASubscriptionForms.medexpFormControl.replace(
            /[^0-9\.]+/g,
            ''
          )
        );

        this.apaQuoteCalcReq.inputsAPAObj.medicalFees = number;
        this.apaQuoteCalcReq.inputsAPAObj.effectiveDate =
        this.quoteApaForms.value.aPASubscriptionForms.effdateFormControl;
        this.apaQuoteCalcReq.inputsAPAObj.historiqueCouverture =
        this.quoteApaForms.value.aPASubscriptionForms.personalaccinsFormControl;
      } else if (this.quoteApaForms.value.aPASubscriptionForms.prosportFormControl == 'Yes') {
        prosportFormControls = true;
        this.apaQuoteCalcReq.inputsAPAObj.deathCapital = 0;
        this.apaQuoteCalcReq.inputsAPAObj.disabilityCapital = 0;
        this.apaQuoteCalcReq.inputsAPAObj.medicalFees = 0;
        this.apaQuoteCalcReq.inputsAPAObj.effectiveDate = '';
        this.apaQuoteCalcReq.inputsAPAObj.historiqueCouverture = false;
      }
      this.apaQuoteCalcReq.inputsAPAObj.sportPratice = prosportFormControls;

      let illnessFormControls: boolean = false;


      if ( this.quoteApaForms.value.aPASubscriptionForms.illnessFormControl == 'No') {
        illnessFormControls = false;
        var number = Number(
          this.quoteApaForms.value.aPASubscriptionForms.deathFormControl.replace(
            /[^0-9\.]+/g,
            ''
          )
        );
        this.apaQuoteCalcReq.inputsAPAObj.deathCapital = number;
        var number = Number(
          this.quoteApaForms.value.aPASubscriptionForms.disabilityFormControl.replace(
            /[^0-9\.]+/g,
            ''
          )
        );
        this.apaQuoteCalcReq.inputsAPAObj.disabilityCapital = number;
        var number = Number(
          this.quoteApaForms.value.aPASubscriptionForms.medexpFormControl.replace(
            /[^0-9\.]+/g,
            ''
          )
        );
        this.apaQuoteCalcReq.inputsAPAObj.medicalFees = number;
        this.apaQuoteCalcReq.inputsAPAObj.effectiveDate =
        this.quoteApaForms.value.aPASubscriptionForms.effdateFormControl;
        this.apaQuoteCalcReq.inputsAPAObj.historiqueCouverture =
        this.quoteApaForms.value.aPASubscriptionForms.personalaccinsFormControl;
      } else if ( this.quoteApaForms.value.aPASubscriptionForms.illnessFormControl == 'Yes') {
        illnessFormControls = true;
        this.apaQuoteCalcReq.inputsAPAObj.deathCapital = 0;
        this.apaQuoteCalcReq.inputsAPAObj.disabilityCapital = 0;
        this.apaQuoteCalcReq.inputsAPAObj.medicalFees = 0;
        this.apaQuoteCalcReq.inputsAPAObj.effectiveDate = '';
        this.apaQuoteCalcReq.inputsAPAObj.historiqueCouverture = false;
      }
      this.apaQuoteCalcReq.inputsAPAObj.manualWork = illnessFormControls;

      let personalaccinsFormControls: boolean = false;
      if ( this.quoteApaForms.value.aPASubscriptionForms.personalaccinsFormControl == 'Yes') {
        personalaccinsFormControls = true;
        this.apaQuoteCalcReq.inputsAPAObj.resiliationContrat =
           this.quoteApaForms.value.aPASubscriptionForms.terminationFormControl;
      } else if (
        this.quoteApaForms.value.aPASubscriptionForms.personalaccinsFormControl == 'No'
      ) {
        personalaccinsFormControls = false;
        this.apaQuoteCalcReq.inputsAPAObj.raisonresiliation =
          ReasonForAPAInsuCancelation.DEFAULT.toString();
      }
      this.apaQuoteCalcReq.inputsAPAObj.historiqueCouverture =
        personalaccinsFormControls;

      let terminationFormControls: boolean = false;
      if ( this.quoteApaForms.value.aPASubscriptionForms.terminationFormControl == 'Yes') {
        terminationFormControls = true;
        if (
           this.quoteApaForms.value.aPASubscriptionForms.reasonFormControl ==
          'Significant loss experience'
        ) {
          this.apaQuoteCalcReq.inputsAPAObj.raisonresiliation =
            ReasonForAPAInsuCancelation.RAISON1.toString();
        } else if (
           this.quoteApaForms.value.aPASubscriptionForms.reasonFormControl ==
          'Aggravation of risk'
        ) {
          this.apaQuoteCalcReq.inputsAPAObj.raisonresiliation =
            ReasonForAPAInsuCancelation.RAISON2.toString();
        } else if (
           this.quoteApaForms.value.aPASubscriptionForms.reasonFormControl ==
          'Change of domicile'
        ) {
          this.apaQuoteCalcReq.inputsAPAObj.raisonresiliation =
            ReasonForAPAInsuCancelation.RAISON3.toString();
        } else if (
           this.quoteApaForms.value.aPASubscriptionForms.reasonFormControl ==
          'Change of activity'
        ) {
          this.apaQuoteCalcReq.inputsAPAObj.raisonresiliation =
            ReasonForAPAInsuCancelation.RAISON4.toString();
        } else if (
           this.quoteApaForms.value.aPASubscriptionForms.reasonFormControl ==
          'Disappearance of the insured risk'
        ) {
          this.apaQuoteCalcReq.inputsAPAObj.raisonresiliation =
            ReasonForAPAInsuCancelation.RAISON5.toString();
        }
      } else if (
        this.quoteApaForms.value.aPASubscriptionForms.terminationFormControl == 'No'
      ) {
        terminationFormControls = false;
        this.apaQuoteCalcReq.inputsAPAObj.raisonresiliation =
          ReasonForAPAInsuCancelation.DEFAULT.toString();
      }

      this.apaQuoteCalcReq.inputsAPAObj.resiliationContrat =
        terminationFormControls;

      let effdts: Date =  this.quoteApaForms.value.aPASubscriptionForms.effdateFormControl;
      this.apaQuoteCalcReq.inputsAPAObj.effectiveDate =
        this.datepipe.transform(effdts, 'yyyy-MM-dd') || '';
 

    
       this.nonlifeapaservice.subscribeQuoteCalcApa(this.apaQuoteCalcReq)
    .subscribe(async (data) => {
      this.apaQuoteCalcResp = data;

      await this.nonlifeapaservice.setAPASubDetails(this.apaQuoteCalcResp);
      this.aftersubmit.emit(true);
    });

    this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.mainActivity =
    this.quoteApaForms.value.aPASubscriptionForms.primaryactFormControl;

    if (
      this.quoteApaForms.value.aPASubscriptionForms.manualworkFormControl ==
      'None even occasional'
    ) {
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.categorySP =
        SocioProfessionalCategory.CLASS1;
    } else if (
      this.quoteApaForms.value.aPASubscriptionForms.manualworkFormControl == 'Occasional'
    ) {
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.categorySP =
        SocioProfessionalCategory.CLASS2;
    } else if (
      this.quoteApaForms.value.aPASubscriptionForms.manualworkFormControl ==
      'With heavy mechanical tools'
    ) {
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.categorySP =
        SocioProfessionalCategory.CLASS3;
    } else if (
      this.quoteApaForms.value.aPASubscriptionForms.manualworkFormControl ==
      'With heavy tools, explosives, scaffolding, crane'
    ) {
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.categorySP =
        SocioProfessionalCategory.CLASS4;
    }

    let prosportFormControl: boolean = false;
    if ( this.quoteApaForms.value.aPASubscriptionForms.prosportFormControl == 'No') {
      prosportFormControl = false;
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.manualWork =
      this.quoteApaForms.value.aPASubscriptionForms.illnessFormControl;
      var number = Number(
        this.quoteApaForms.value.aPASubscriptionForms.deathFormControl.replace(
          /[^0-9\.]+/g,
          ''
        )
      );
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.deathCapital =
        number;
      var number = Number(
        this.quoteApaForms.value.aPASubscriptionForms.disabilityFormControl.replace(
          /[^0-9\.]+/g,
          ''
        )
      );
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.disabilityCapital =
        number;
      var number = Number(
        this.quoteApaForms.value.aPASubscriptionForms.medexpFormControl.replace(
          /[^0-9\.]+/g,
          ''
        )
      );
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.medicalFees =
        number;
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.effectiveDate =
      this.quoteApaForms.value.aPASubscriptionForms.effdateFormControl;
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.historiqueCouverture =
      this.quoteApaForms.value.aPASubscriptionForms.personalaccinsFormControl;
    } else if ( this.quoteApaForms.value.aPASubscriptionForms.prosportFormControl == 'Yes') {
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
    if ( this.quoteApaForms.value.aPASubscriptionForms.illnessFormControl == 'No') {
      illnessFormControl = false;
      var number = Number(
        this.quoteApaForms.value.aPASubscriptionForms.deathFormControl.replace(
          /[^0-9\.]+/g,
          ''
        )
      );
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.deathCapital =
        number;
      var number = Number(
        this.quoteApaForms.value.aPASubscriptionForms.disabilityFormControl.replace(
          /[^0-9\.]+/g,
          ''
        )
      );
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.disabilityCapital =
        number;
      var number = Number(
        this.quoteApaForms.value.aPASubscriptionForms.medexpFormControl.replace(
          /[^0-9\.]+/g,
          ''
        )
      );
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.medicalFees =
        number;
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.effectiveDate =
      this.quoteApaForms.value.aPASubscriptionForms.effdateFormControl;
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.historiqueCouverture =
      this.quoteApaForms.value.aPASubscriptionForms.personalaccinsFormControl;
    } else if ( this.quoteApaForms.value.aPASubscriptionForms.illnessFormControl == 'Yes') {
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
    if ( this.quoteApaForms.value.aPASubscriptionForms.personalaccinsFormControl == 'Yes') {
      personalaccinsFormControl = true;
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.resiliationContrat =
      this.quoteApaForms.value.aPASubscriptionForms.terminationFormControl;
    } else if (
      this.quoteApaForms.value.aPASubscriptionForms.personalaccinsFormControl == 'No'
    ) {
      personalaccinsFormControl = false;
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.raisonresiliation =
        ReasonForAPAInsuCancelation.DEFAULT.toString();
    }
    this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.historiqueCouverture =
      personalaccinsFormControl;

    let terminationFormControl: boolean = false;
    if ( this.quoteApaForms.value.aPASubscriptionForms.terminationFormControl == 'Yes') {
      terminationFormControl = true;
      if (
        this.quoteApaForms.value.aPASubscriptionForms.reasonFormControl ==
        'Significant loss experience'
      ) {
        this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.raisonresiliation =
          ReasonForAPAInsuCancelation.RAISON1.toString();
      } else if (
        this.quoteApaForms.value.aPASubscriptionForms.reasonFormControl ==
        'Aggravation of risk'
      ) {
        this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.raisonresiliation =
          ReasonForAPAInsuCancelation.RAISON2.toString();
      } else if (
        this.quoteApaForms.value.aPASubscriptionForms.reasonFormControl ==
        'Change of domicile'
      ) {
        this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.raisonresiliation =
          ReasonForAPAInsuCancelation.RAISON3.toString();
      } else if (
        this.quoteApaForms.value.aPASubscriptionForms.reasonFormControl ==
        'Change of activity'
      ) {
        this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.raisonresiliation =
          ReasonForAPAInsuCancelation.RAISON4.toString();
      } else if (
        this.quoteApaForms.value.aPASubscriptionForms.reasonFormControl ==
        'Disappearance of the insured risk'
      ) {
        this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.raisonresiliation =
          ReasonForAPAInsuCancelation.RAISON5.toString();
      }
    } else if ( this.quoteApaForms.value.aPASubscriptionForms.terminationFormControl == 'No') {
      terminationFormControl = false;
      this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.raisonresiliation =
        ReasonForAPAInsuCancelation.DEFAULT.toString();
    }

    this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.resiliationContrat =
      terminationFormControl;

    let effdt: Date =  this.quoteApaForms.value.aPASubscriptionForms.effdateFormControl;
    this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.inputsAPAObj.effectiveDate =
      this.datepipe.transform(effdt, 'yyyy-MM-dd') || '';
    this.nonlifeapaservice.setSaveQuote(this.saveApaQuoteCalcValuesReq);
  }
}
