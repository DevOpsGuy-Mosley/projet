import {
  LifeQuoteCalcinputs,
  LifeQuoteCalcRequest,
  LifeQuoteCalcResponseValues,
} from '&app/agent-modules/models/LifeQuoteCalcDS';
import { CustomerServiceService } from '&app/agent-modules/services/customer-service.service';
import { LifequotecalcServiceService } from '&app/agent-modules/services/lifequotecalc-service.service';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { DateAdapter } from '@angular/material/core';

@Component({
  selector: 'app-quote-getquote-etudes-subscription',
  templateUrl: './quote-getquote-etudes-subscription.component.html',
  styleUrls: ['./quote-getquote-etudes-subscription.component.scss'],
  providers: [DatePipe],
})
export class QuoteGetquoteEtudesSubscriptionComponent implements OnInit {
  @Output()
  inputChanged: EventEmitter<boolean> = new EventEmitter<boolean>();
  @Output() aftersubmit: EventEmitter<boolean> = new EventEmitter<boolean>();

  quotationselection: string = '1';
  contractselection: string;
  hideRequired: boolean = true;
  ngSelect = 'No';
  currencyvalidation: any;
  customerdob: string = '';
  customdob: any;
  dobcustomer: boolean = false;

  minDate: Date;
  maxDate: Date;
  maxDate1: Date = new Date();

  lifeQuoteCalcinputsobj: LifeQuoteCalcinputs = {
    gender: 0,
    subscriptionType: 0,
    productcode: 0,
    plancode: 0,
    haveExistingpolicy: false,
    initialContribution: 0,
    benafitsAmount: 0,
    curntMonthContribution: 0,
    newMonthContribution: 0,
    dOB: '',
    retirementAge: 0,
    contributionStartDate: '',
  };

  lifeQuoteCalcRequest: LifeQuoteCalcRequest = {
    agentId: 0,
    lifeQuoteCalcinputsobj: this.lifeQuoteCalcinputsobj,
  };

  lifeQuoteCalcResponseValues: LifeQuoteCalcResponseValues;
  dobform: boolean;

  myFormEtudesSubscription = this.formBuilder.group({
    durationFormControl: new FormControl('5yr'),
    amountFormControl: new FormControl('one'),
    gender1FormControl: new FormControl(''),
    initcontrbtn1FormControl: new FormControl('0'),
    dob1FormControl: new FormControl(''),
    contlength1FormControl: new FormControl('10'),
    exstpolicyFormControl: new FormControl(''),
    currentcontrbtnFormControl: new FormControl(''),
    newcontrbtnFormControl: new FormControl('10000'),
    monthlycontrbtnFormControl: new FormControl('10000'),
    contrbtndate1FormControl: new FormControl(''),
    gender2FormControl: new FormControl(''),
    initcontrbtn2FormControl: new FormControl('0'),
    dob2FormControl: new FormControl(''),
    contlength2FormControl: new FormControl('10'),
    contrbtndate2FormControl: new FormControl(''),
    termamtFormControl: new FormControl(''),
  });
  dobfounddob1formcontrol: boolean = false;

  constructor(
    private CustomerService: CustomerServiceService,
    private formBuilder: FormBuilder,
    private lifequotecalcservice: LifequotecalcServiceService,
    private datepipe: DatePipe,
    private currencypipe: CurrencyPipe,
    private dateAdapter: DateAdapter<Date>
  ) {
    this.dateAdapter.setLocale('en-GB');
  }

  ngOnInit(): void {
    if (this.CustomerService.getnavigation == 'lead') {
      if (
        this.CustomerService.getLeadDob() == null ||
        this.CustomerService.getLeadDob() == ''
      ) {
        this.dobfounddob1formcontrol = false;
      } else {
        this.dobfounddob1formcontrol = true;
        this.myFormEtudesSubscription.patchValue({
          dob1FormControl: this.customdob,
          dob2FormControl: this.customdob,
        })
      }
    } else if (this.CustomerService.getnavigation == 'czone') {
      this.customerdob = this.CustomerService.getDob();
      if (this.customerdob != null) {
        this.customdob = this.datepipe.transform(
          this.customerdob,
          'dd-MM-yyyy'
        );
        this.dobfounddob1formcontrol = true;
        this.myFormEtudesSubscription.patchValue({
          dob1FormControl: this.customdob,
          dob2FormControl: this.customdob,
        });
      } else {
        this.dobfounddob1formcontrol = false;
      }
    } else {
      this.dobfounddob1formcontrol = false;
      this.myFormEtudesSubscription.patchValue({
        dob1FormControl: '',
        dob2FormControl: '',
      });
    }

    this.myFormEtudesSubscription
      .get('gender1FormControl')
      ?.setValidators([Validators.required]);
    this.myFormEtudesSubscription
      .get('dob1FormControl')
      ?.setValidators([Validators.required]);
    this.myFormEtudesSubscription
      .get('contlength1FormControl')
      ?.setValidators([Validators.required]);
    this.myFormEtudesSubscription
      .get('exstpolicyFormControl')
      ?.setValidators([Validators.required]);
    this.myFormEtudesSubscription
      .get('contrbtndate1FormControl')
      ?.setValidators([Validators.required]);
    this.myFormEtudesSubscription.updateValueAndValidity();

    this.minDate = new Date();
    this.maxDate = new Date();
    this.minDate.setDate(this.minDate.getDate() + 1);
    this.maxDate.setDate(this.minDate.getDate() + 90);

    let maxDate1 = new Date();
    this.maxDate1.setFullYear(maxDate1.getFullYear() - 18);

    this.myFormEtudesSubscription.valueChanges.subscribe((form) => {
      if (form.initcontrbtn1FormControl) {
        this.myFormEtudesSubscription.patchValue(
          {
            initcontrbtn1FormControl: this.currencypipe.transform(
              form.initcontrbtn1FormControl
                .replace(/\D/g, '')
                .replace(/^ +/, ''),
              'CAD',
              '',
              '1.0-0',
              'fr'
            ),
          },
          { emitEvent: false }
        );
      }

      if (form.currentcontrbtnFormControl) {
        this.myFormEtudesSubscription.patchValue(
          {
            currentcontrbtnFormControl: this.currencypipe.transform(
              form.currentcontrbtnFormControl
                .replace(/\D/g, '')
                .replace(/^ +/, ''),
              'CAD',
              '',
              '1.0-0',
              'fr'
            ),
          },
          { emitEvent: false }
        );
      }

      if (form.newcontrbtnFormControl) {
        this.myFormEtudesSubscription.patchValue(
          {
            newcontrbtnFormControl: this.currencypipe.transform(
              Number(form.newcontrbtnFormControl.replace(/\D/g, '')),
              'CAD',
              '',
              '1.0-0',
              'fr'
            ),
          },
          { emitEvent: false }
        );
      }

      if (form.monthlycontrbtnFormControl) {
        this.myFormEtudesSubscription.patchValue(
          {
            monthlycontrbtnFormControl: this.currencypipe.transform(
              Number(form.monthlycontrbtnFormControl.replace(/\D/g, '')),
              'CAD',
              '',
              '1.0-0',
              'fr'
            ),
          },
          { emitEvent: false }
        );
      }

      if (form.initcontrbtn2FormControl) {
        this.myFormEtudesSubscription.patchValue(
          {
            initcontrbtn2FormControl: this.currencypipe.transform(
              form.initcontrbtn2FormControl
                .replace(/\D/g, '')
                .replace(/^ +/, ''),
              'CAD',
              '',
              '1.0-0',
              'fr'
            ),
          },
          { emitEvent: false }
        );
      }

      if (form.termamtFormControl) {
        this.myFormEtudesSubscription.patchValue(
          {
            termamtFormControl: this.currencypipe.transform(
              form.termamtFormControl.replace(/\D/g, '').replace(/^ +/, ''),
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

  ngOnDestroy() {
    this.CustomerService.setnavigatio('getquote');
  }

  onChange(value: any) {
    this.quotationselection = value.value;

    if (this.myFormEtudesSubscription.valid) {
      this.inputChanged.emit(true);
    } else {
      this.inputChanged.emit(false);
    }

    this.myFormEtudesSubscription.valueChanges.subscribe((selectedValue) => {
      if (this.myFormEtudesSubscription.valid) {
        this.inputChanged.emit(true);
      } else {
        this.inputChanged.emit(false);
      }
    });

    if (this.quotationselection == '1') {
      this.myFormEtudesSubscription
        .get('gender1FormControl')
        ?.setValidators([Validators.required]);
      this.myFormEtudesSubscription
        .get('gender1FormControl')
        ?.updateValueAndValidity();

      this.myFormEtudesSubscription
        .get('dob1FormControl')
        ?.setValidators([Validators.required]);
      this.myFormEtudesSubscription
        .get('dob1FormControl')
        ?.updateValueAndValidity();

      this.myFormEtudesSubscription
        .get('contlength1FormControl')
        ?.setValidators([Validators.required]);
      this.myFormEtudesSubscription
        .get('contlength1FormControl')
        ?.updateValueAndValidity();

      this.myFormEtudesSubscription
        .get('exstpolicyFormControl')
        ?.setValidators([Validators.required]);
      this.myFormEtudesSubscription
        .get('exstpolicyFormControl')
        ?.updateValueAndValidity();

      this.myFormEtudesSubscription
        .get('contrbtndate1FormControl')
        ?.setValidators([Validators.required]);
      this.myFormEtudesSubscription
        .get('contrbtndate1FormControl')
        ?.updateValueAndValidity();

      this.myFormEtudesSubscription
        .get('gender2FormControl')
        ?.removeValidators([Validators.required]);
      this.myFormEtudesSubscription
        .get('gender2FormControl')
        ?.updateValueAndValidity();

      this.myFormEtudesSubscription
        .get('dob2FormControl')
        ?.removeValidators([Validators.required]);
      this.myFormEtudesSubscription
        .get('dob2FormControl')
        ?.updateValueAndValidity();

      this.myFormEtudesSubscription
        .get('contlength2FormControl')
        ?.removeValidators([Validators.required]);
      this.myFormEtudesSubscription
        .get('contlength2FormControl')
        ?.updateValueAndValidity();

      this.myFormEtudesSubscription
        .get('contrbtndate2FormControl')
        ?.removeValidators([Validators.required]);
      this.myFormEtudesSubscription
        .get('contrbtndate2FormControl')
        ?.updateValueAndValidity();

      this.myFormEtudesSubscription
        .get('termamtFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormEtudesSubscription
        .get('termamtFormControl')
        ?.updateValueAndValidity();

      this.myFormEtudesSubscription.updateValueAndValidity();
    } else if (this.quotationselection == '2') {
      this.myFormEtudesSubscription
        .get('gender2FormControl')
        ?.setValidators([Validators.required]);
      this.myFormEtudesSubscription
        .get('gender2FormControl')
        ?.updateValueAndValidity();

      this.myFormEtudesSubscription
        .get('dob2FormControl')
        ?.setValidators([Validators.required]);
      this.myFormEtudesSubscription
        .get('dob2FormControl')
        ?.updateValueAndValidity();

      this.myFormEtudesSubscription
        .get('contlength2FormControl')
        ?.setValidators([Validators.required]);
      this.myFormEtudesSubscription
        .get('contlength2FormControl')
        ?.updateValueAndValidity();

      this.myFormEtudesSubscription
        .get('contrbtndate2FormControl')
        ?.setValidators([Validators.required]);
      this.myFormEtudesSubscription
        .get('contrbtndate2FormControl')
        ?.updateValueAndValidity();

      this.myFormEtudesSubscription
        .get('termamtFormControl')
        ?.setValidators([Validators.required]);
      this.myFormEtudesSubscription
        .get('termamtFormControl')
        ?.updateValueAndValidity();

      this.myFormEtudesSubscription
        .get('gender1FormControl')
        ?.removeValidators([Validators.required]);
      this.myFormEtudesSubscription
        .get('gender1FormControl')
        ?.updateValueAndValidity();

      this.myFormEtudesSubscription
        .get('dob1FormControl')
        ?.removeValidators([Validators.required]);
      this.myFormEtudesSubscription
        .get('dob1FormControl')
        ?.updateValueAndValidity();

      this.myFormEtudesSubscription
        .get('contlength1FormControl')
        ?.removeValidators([Validators.required]);
      this.myFormEtudesSubscription
        .get('contlength1FormControl')
        ?.updateValueAndValidity();

      this.myFormEtudesSubscription
        .get('exstpolicyFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormEtudesSubscription
        .get('exstpolicyFormControl')
        ?.updateValueAndValidity();

      this.myFormEtudesSubscription
        .get('contrbtndate1FormControl')
        ?.removeValidators([Validators.required]);
      this.myFormEtudesSubscription
        .get('contrbtndate1FormControl')
        ?.updateValueAndValidity();

      this.myFormEtudesSubscription.updateValueAndValidity();
    }
  }

  onPolicyChange(value: string) {
    this.contractselection = value;

    if (this.myFormEtudesSubscription.valid) {
      this.inputChanged.emit(true);
    } else {
      this.inputChanged.emit(false);
    }

    this.myFormEtudesSubscription.valueChanges.subscribe((selectedValue) => {
      if (this.myFormEtudesSubscription.valid) {
        this.inputChanged.emit(true);
      } else {
        this.inputChanged.emit(false);
      }
    });

    if (this.quotationselection == '1' && this.contractselection == 'Yes') {
      this.myFormEtudesSubscription
        .get('currentcontrbtnFormControl')
        ?.setValidators([Validators.required]);
      this.myFormEtudesSubscription
        .get('currentcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.myFormEtudesSubscription
        .get('newcontrbtnFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterthantenthousandValidator(),
          ])
        );
      this.myFormEtudesSubscription
        .get('newcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.myFormEtudesSubscription
        .get('monthlycontrbtnFormControl')
        ?.setValidators(null);
      this.myFormEtudesSubscription
        .get('monthlycontrbtnFormControl')
        ?.updateValueAndValidity();
    } else if (
      this.quotationselection == '1' &&
      this.contractselection == 'No'
    ) {
      this.myFormEtudesSubscription
        .get('monthlycontrbtnFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterthantenthousandValidator(),
          ])
        );
      this.myFormEtudesSubscription
        .get('monthlycontrbtnFormControl')
        ?.updateValueAndValidity();

      this.myFormEtudesSubscription
        .get('currentcontrbtnFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormEtudesSubscription
        .get('currentcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.myFormEtudesSubscription
        .get('newcontrbtnFormControl')
        ?.setValidators(null);
      this.myFormEtudesSubscription
        .get('newcontrbtnFormControl')
        ?.updateValueAndValidity();
    }
  }

  async onSubmit() {
    if (this.myFormEtudesSubscription.valid && this.quotationselection == '1') {
      this.lifeQuoteCalcinputsobj.subscriptionType = 0;

      if (this.myFormEtudesSubscription.value.gender1FormControl == 'Female') {
        this.lifeQuoteCalcinputsobj.gender = 1;
      } else if (
        this.myFormEtudesSubscription.value.gender1FormControl == 'Male'
      ) {
        this.lifeQuoteCalcinputsobj.gender = 0;
      }

      var number = Number(
        this.myFormEtudesSubscription.value.initcontrbtn1FormControl.replace(
          /[^0-9\.]+/g,
          ''
        )
      );
      this.lifeQuoteCalcinputsobj.initialContribution = number;
      this.lifeQuoteCalcinputsobj.dOB =
        this.myFormEtudesSubscription.value.dob1FormControl;
      let exstpolicyFormControl: boolean = false;

      if (this.myFormEtudesSubscription.value.exstpolicyFormControl == 'Yes') {
        exstpolicyFormControl = true;
        var number = Number(
          this.myFormEtudesSubscription.value.currentcontrbtnFormControl.replace(
            /[^0-9\.]+/g,
            ''
          )
        );
        this.lifeQuoteCalcinputsobj.curntMonthContribution = number;
        var number = Number(
          this.myFormEtudesSubscription.value.newcontrbtnFormControl.replace(
            /[^0-9\.]+/g,
            ''
          )
        );
        this.lifeQuoteCalcinputsobj.newMonthContribution = number;
      } else if (
        this.myFormEtudesSubscription.value.exstpolicyFormControl == 'No'
      ) {
        exstpolicyFormControl = false;
        var number = Number(
          this.myFormEtudesSubscription.value.monthlycontrbtnFormControl.replace(
            /[^0-9\.]+/g,
            ''
          )
        );
        this.lifeQuoteCalcinputsobj.curntMonthContribution = number;
        this.lifeQuoteCalcinputsobj.newMonthContribution = 0;
      }

      this.lifeQuoteCalcinputsobj.haveExistingpolicy = exstpolicyFormControl;
      this.lifeQuoteCalcinputsobj.contributionStartDate =
        this.myFormEtudesSubscription.value.contrbtndate1FormControl;
      this.lifeQuoteCalcinputsobj.productcode = 91;

      if (
        this.myFormEtudesSubscription.value.durationFormControl == '5yr' &&
        this.myFormEtudesSubscription.value.amountFormControl == 'one'
      ) {
        this.lifeQuoteCalcinputsobj.plancode = 80;
      } else if (
        this.myFormEtudesSubscription.value.durationFormControl == '5yr' &&
        this.myFormEtudesSubscription.value.amountFormControl == 'two'
      ) {
        this.lifeQuoteCalcinputsobj.plancode = 82;
      } else if (
        this.myFormEtudesSubscription.value.durationFormControl == '7yr' &&
        this.myFormEtudesSubscription.value.amountFormControl == 'one'
      ) {
        this.lifeQuoteCalcinputsobj.plancode = 81;
      } else if (
        this.myFormEtudesSubscription.value.durationFormControl == '7yr' &&
        this.myFormEtudesSubscription.value.amountFormControl == 'two'
      ) {
        this.lifeQuoteCalcinputsobj.plancode = 83;
      }
      this.lifeQuoteCalcinputsobj.retirementAge =
        this.myFormEtudesSubscription.value.contlength1FormControl;

      this.lifeQuoteCalcRequest.lifeQuoteCalcinputsobj =
        this.lifeQuoteCalcinputsobj;

      let dOB: Date = this.myFormEtudesSubscription.value.dob1FormControl;
      this.lifeQuoteCalcRequest.lifeQuoteCalcinputsobj.dOB =
        this.datepipe.transform(dOB, 'yyyy-MM-dd') || '';

      let contributionStartDate: Date =
        this.myFormEtudesSubscription.value.contrbtndate1FormControl;
      this.lifeQuoteCalcRequest.lifeQuoteCalcinputsobj.contributionStartDate =
        this.datepipe.transform(contributionStartDate, 'yyyy-MM-dd') || '';
    } else if (
      this.myFormEtudesSubscription.valid &&
      this.quotationselection == '2'
    ) {
      this.lifeQuoteCalcinputsobj.subscriptionType = 1;
      if (this.myFormEtudesSubscription.value.gender2FormControl == 'Female') {
        this.lifeQuoteCalcinputsobj.gender = 1;
      } else if (
        this.myFormEtudesSubscription.value.gender2FormControl == 'Male'
      ) {
        this.lifeQuoteCalcinputsobj.gender = 0;
      }
      var number = Number(
        this.myFormEtudesSubscription.value.initcontrbtn2FormControl.replace(
          /[^0-9\.]+/g,
          ''
        )
      );
      this.lifeQuoteCalcinputsobj.initialContribution = number;

      this.lifeQuoteCalcinputsobj.dOB =
        this.myFormEtudesSubscription.value.dob2FormControl;
      this.lifeQuoteCalcinputsobj.contributionStartDate =
        this.myFormEtudesSubscription.value.contrbtndate2FormControl;

      var number = Number(
        this.myFormEtudesSubscription.value.termamtFormControl.replace(
          /[^0-9\.]+/g,
          ''
        )
      );
      this.lifeQuoteCalcinputsobj.benafitsAmount = number;

      this.lifeQuoteCalcinputsobj.productcode = 91;
      if (
        this.myFormEtudesSubscription.value.durationFormControl == '5yr' &&
        this.myFormEtudesSubscription.value.amountFormControl == 'one'
      ) {
        this.lifeQuoteCalcinputsobj.plancode = 80;
      } else if (
        this.myFormEtudesSubscription.value.durationFormControl == '5yr' &&
        this.myFormEtudesSubscription.value.amountFormControl == 'two'
      ) {
        this.lifeQuoteCalcinputsobj.plancode = 82;
      } else if (
        this.myFormEtudesSubscription.value.durationFormControl == '7yr' &&
        this.myFormEtudesSubscription.value.amountFormControl == 'one'
      ) {
        this.lifeQuoteCalcinputsobj.plancode = 81;
      } else if (
        this.myFormEtudesSubscription.value.durationFormControl == '7yr' &&
        this.myFormEtudesSubscription.value.amountFormControl == 'two'
      ) {
        this.lifeQuoteCalcinputsobj.plancode = 83;
      }
      this.lifeQuoteCalcinputsobj.retirementAge =
        this.myFormEtudesSubscription.value.contlength2FormControl;
      this.lifeQuoteCalcRequest.lifeQuoteCalcinputsobj =
        this.lifeQuoteCalcinputsobj;

      let dOB: Date = this.myFormEtudesSubscription.value.dob2FormControl;
      this.lifeQuoteCalcRequest.lifeQuoteCalcinputsobj.dOB =
        this.datepipe.transform(dOB, 'yyyy-MM-dd') || '';

      let contributionStartDate: Date =
        this.myFormEtudesSubscription.value.contrbtndate2FormControl;
      this.lifeQuoteCalcRequest.lifeQuoteCalcinputsobj.contributionStartDate =
        this.datepipe.transform(contributionStartDate, 'yyyy-MM-dd') || '';
    }
    (
      await this.lifequotecalcservice.LifeQuoteCalc(this.lifeQuoteCalcRequest)
    ).subscribe(async (data) => {
      this.lifeQuoteCalcResponseValues = data;
      if (this.lifeQuoteCalcResponseValues.apiStatus) {
        await this.lifequotecalcservice.setEtudesSubDetails(
          this.lifeQuoteCalcResponseValues
        );
        this.aftersubmit.emit(true);
      }
    });
  }
}
