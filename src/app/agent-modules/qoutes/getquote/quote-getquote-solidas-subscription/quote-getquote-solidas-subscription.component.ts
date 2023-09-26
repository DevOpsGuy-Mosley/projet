import { CurrencyPipe, DatePipe } from '@angular/common';
import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { DateAdapter } from '@angular/material/core';
import { QuoteGetquoteSolidasViewquoteComponent } from '../quote-getquote-solidas-viewquote/quote-getquote-solidas-viewquote.component';
import {
  LifeQuoteCalcinputs,
  LifeQuoteCalcRequest,
  LifeQuoteCalcResponseValues,
} from '&app/agent-modules/models/LifeQuoteCalcDS';
import { CustomerServiceService } from '&app/agent-modules/services/customer-service.service';
import { LifequotecalcServiceService } from '&app/agent-modules/services/lifequotecalc-service.service';

@Component({
  selector: 'app-quote-getquote-solidas-subscription',
  templateUrl: './quote-getquote-solidas-subscription.component.html',
  styleUrls: ['./quote-getquote-solidas-subscription.component.scss'],
  providers: [DatePipe],
})
export class QuoteGetquoteSolidasSubscriptionComponent implements OnInit {
  @ViewChild(QuoteGetquoteSolidasViewquoteComponent)
  childquoteGetquoteSolidasViewquote: QuoteGetquoteSolidasViewquoteComponent;
  @Output() inputChanged: EventEmitter<boolean> = new EventEmitter<boolean>();
  @Output() aftersubmit: EventEmitter<boolean> = new EventEmitter<boolean>();
  @Input()
  load: QuoteGetquoteSolidasViewquoteComponent;

  ngSelect = 'No';
  quotationselection: string = '1';
  contractselection: string;
  hideRequired: boolean = true;
  mincontbnlimit: number = 0;
  policy: string = 'Yes';
  valuechange: string;
  ngPremium = '116';
  maxDate1: Date = new Date();
  minDate: Date;
  maxDate: Date;
  contributionvalue: any;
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

  customerdob: string = '';
  customdob: any;
  dobcustomer: boolean = false;
  dobfounddob1formcontrol: boolean = false;

  myFormSolidasSubscription = this.formBuilder.group({
    gender1FormControl: new FormControl(''),
    initcontrbtn1FormControl: new FormControl('0'),
    dob1FormControl: new FormControl(''),
    contlength1FormControl: new FormControl('10'),
    death1FormControl: new FormControl(''),
    exstsolidasFormControl: new FormControl(''),
    currentcontrbtnFormControl: new FormControl(''),
    newcontrbtnFormControl: new FormControl('10000'),
    monthlycontrbtnFormControl: new FormControl('10000'),
    contrbtndate1FormControl: new FormControl(''),
    gender2FormControl: new FormControl(''),
    initcontrbtn2FormControl: new FormControl('0'),
    dob2FormControl: new FormControl(''),
    contlength2FormControl: new FormControl('10'),
    death2FormControl: new FormControl(''),
    contrbtndate2FormControl: new FormControl(''),
    termsvgFormControl: new FormControl(''),
  });

  dobform: boolean;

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
        this.myFormSolidasSubscription.patchValue({
          dob1FormControl: this.customdob,
          dob2FormControl: this.customdob,
        });
      }
    } else if (this.CustomerService.getnavigation == 'czone') {
      this.customerdob = this.CustomerService.getDob();
      if (this.customerdob != null) {
        this.customdob = this.datepipe.transform(
          this.customerdob,
          'dd-MM-yyyy'
        );
        this.dobfounddob1formcontrol = true;
        this.myFormSolidasSubscription.patchValue({
          dob1FormControl: this.customdob,
          dob2FormControl: this.customdob,
        });
      } else {
        this.dobfounddob1formcontrol = false;
      }
    } else {
      this.dobfounddob1formcontrol = false;
      this.myFormSolidasSubscription.patchValue({
        dob1FormControl: '',
        dob2FormControl: '',
      });
    }

    this.myFormSolidasSubscription
      .get('gender1FormControl')
      ?.setValidators([Validators.required]);
    this.myFormSolidasSubscription
      .get('dob1FormControl')
      ?.setValidators([Validators.required]);
    this.myFormSolidasSubscription
      .get('contlength1FormControl')
      ?.setValidators([Validators.required]);
    this.myFormSolidasSubscription
      .get('death1FormControl')
      ?.setValidators([Validators.required]);
    this.myFormSolidasSubscription
      .get('exstsolidasFormControl')
      ?.setValidators([Validators.required]);
    this.myFormSolidasSubscription
      .get('contrbtndate1FormControl')
      ?.setValidators([Validators.required]);
    this.myFormSolidasSubscription.updateValueAndValidity();

    this.myFormSolidasSubscription.valueChanges.subscribe((selectedValue) => {
      if (this.myFormSolidasSubscription.valid) {
        this.inputChanged.emit(true);
      } else {
        this.inputChanged.emit(false);
      }
    });

    this.minDate = new Date();
    this.maxDate = new Date();
    this.minDate.setDate(this.minDate.getDate() + 1);
    this.maxDate.setDate(this.minDate.getDate() + 90);

    let maxDate1 = new Date();
    this.maxDate1.setFullYear(maxDate1.getFullYear() - 18);

    this.myFormSolidasSubscription.valueChanges.subscribe((form) => {
      if (form.initcontrbtn1FormControl) {
        this.myFormSolidasSubscription.patchValue(
          {
            initcontrbtn1FormControl: this.currencypipe.transform(
              form.initcontrbtn1FormControl.replace(/\D/g, ''),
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
        this.myFormSolidasSubscription.patchValue(
          {
            currentcontrbtnFormControl: this.currencypipe.transform(
              form.currentcontrbtnFormControl.replace(/\D/g, ''),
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
        this.myFormSolidasSubscription.patchValue(
          {
            newcontrbtnFormControl: this.currencypipe.transform(
              form.newcontrbtnFormControl.replace(/\D/g, ''),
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
        this.myFormSolidasSubscription.patchValue(
          {
            monthlycontrbtnFormControl: this.currencypipe.transform(
              form.monthlycontrbtnFormControl.replace(/\D/g, ''),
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
        this.myFormSolidasSubscription.patchValue(
          {
            initcontrbtn2FormControl: this.currencypipe.transform(
              form.initcontrbtn2FormControl.replace(/\D/g, ''),
              'CAD',
              '',
              '1.0-0',
              'fr'
            ),
          },
          { emitEvent: false }
        );
      }

      if (form.termsvgFormControl) {
        this.myFormSolidasSubscription.patchValue(
          {
            termsvgFormControl: this.currencypipe.transform(
              form.termsvgFormControl.replace(/\D/g, ''),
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

    if (this.myFormSolidasSubscription.valid) {
      this.inputChanged.emit(true);
    } else {
      this.inputChanged.emit(false);
    }

    this.myFormSolidasSubscription.valueChanges.subscribe((selectedValue) => {
      if (this.myFormSolidasSubscription.valid) {
        this.inputChanged.emit(true);
      } else {
        this.inputChanged.emit(false);
      }
    });

    if (this.quotationselection == '1') {
      this.myFormSolidasSubscription
        .get('gender1FormControl')
        ?.setValidators([Validators.required]);
      this.myFormSolidasSubscription
        .get('gender1FormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('dob1FormControl')
        ?.setValidators([Validators.required]);
      this.myFormSolidasSubscription
        .get('dob1FormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('contlength1FormControl')
        ?.setValidators([Validators.required]);
      this.myFormSolidasSubscription
        .get('contlength1FormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('death1FormControl')
        ?.setValidators([Validators.required]);
      this.myFormSolidasSubscription
        .get('death1FormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('exstsolidasFormControl')
        ?.setValidators([Validators.required]);
      this.myFormSolidasSubscription
        .get('exstsolidasFormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('contrbtndate1FormControl')
        ?.setValidators([Validators.required]);
      this.myFormSolidasSubscription
        .get('contrbtndate1FormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('gender2FormControl')
        ?.removeValidators([Validators.required]);
      this.myFormSolidasSubscription
        .get('gender2FormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('dob2FormControl')
        ?.removeValidators([Validators.required]);
      this.myFormSolidasSubscription
        .get('dob2FormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('contlength2FormControl')
        ?.removeValidators([Validators.required]);
      this.myFormSolidasSubscription
        .get('contlength2FormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('death2FormControl')
        ?.removeValidators([Validators.required]);
      this.myFormSolidasSubscription
        .get('death2FormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('contrbtndate2FormControl')
        ?.removeValidators([Validators.required]);
      this.myFormSolidasSubscription
        .get('contrbtndate2FormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('termsvgFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormSolidasSubscription
        .get('termsvgFormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription.updateValueAndValidity();
    } else if (this.quotationselection == '2') {
      this.myFormSolidasSubscription
        .get('gender2FormControl')
        ?.setValidators([Validators.required]);
      this.myFormSolidasSubscription
        .get('gender2FormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('dob2FormControl')
        ?.setValidators([Validators.required]);
      this.myFormSolidasSubscription
        .get('dob2FormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('contlength2FormControl')
        ?.setValidators([Validators.required]);
      this.myFormSolidasSubscription
        .get('contlength2FormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('death2FormControl')
        ?.setValidators([Validators.required]);
      this.myFormSolidasSubscription
        .get('death2FormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('contrbtndate2FormControl')
        ?.setValidators([Validators.required]);
      this.myFormSolidasSubscription
        .get('contrbtndate2FormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('termsvgFormControl')
        ?.setValidators([Validators.required]);
      this.myFormSolidasSubscription
        .get('termsvgFormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('gender1FormControl')
        ?.removeValidators([Validators.required]);
      this.myFormSolidasSubscription
        .get('gender1FormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('dob1FormControl')
        ?.removeValidators([Validators.required]);
      this.myFormSolidasSubscription
        .get('dob1FormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('contlength1FormControl')
        ?.removeValidators([Validators.required]);
      this.myFormSolidasSubscription
        .get('contlength1FormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('death1FormControl')
        ?.removeValidators([Validators.required]);
      this.myFormSolidasSubscription
        .get('death1FormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('exstsolidasFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormSolidasSubscription
        .get('exstsolidasFormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('contrbtndate1FormControl')
        ?.removeValidators([Validators.required]);
      this.myFormSolidasSubscription
        .get('contrbtndate1FormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription.updateValueAndValidity();
    }
  }

  onPolicyChange(value: string) {
    this.contractselection = value;

    if (this.myFormSolidasSubscription.valid) {
      this.inputChanged.emit(true);
    } else {
      this.inputChanged.emit(false);
    }

    this.myFormSolidasSubscription.valueChanges.subscribe((selectedValue) => {
      if (this.myFormSolidasSubscription.valid) {
        this.inputChanged.emit(true);
      } else {
        this.inputChanged.emit(false);
      }
    });

    if (this.quotationselection == '1' && this.contractselection == 'Yes') {
      this.mincontbnlimit = 10000;
      this.myFormSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.setValidators([Validators.required]);
      this.myFormSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterThanTenThousandValidator(),
          ])
        );
      this.myFormSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.setValidators(null);
      this.myFormSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.updateValueAndValidity();
    } else if (
      this.quotationselection == '1' &&
      this.contractselection == 'No'
    ) {
      this.mincontbnlimit = 10000;

      this.myFormSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterThanTenThousandValidator(),
          ])
        );
      this.myFormSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.setValidators(null);
      this.myFormSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.updateValueAndValidity();
    }
  }

  onDeathChange(value: any) {
    if (this.myFormSolidasSubscription.valid) {
      this.inputChanged.emit(true);
    } else {
      this.inputChanged.emit(false);
    }

    this.myFormSolidasSubscription.valueChanges.subscribe((selectedValue) => {
      if (this.myFormSolidasSubscription.valid) {
        this.inputChanged.emit(true);
      } else {
        this.inputChanged.emit(false);
      }
    });

    if (value == '116' && this.contractselection == 'Yes') {
      let amount: number = 10000;

      this.myFormSolidasSubscription.patchValue(
        {
          newcontrbtnFormControl: this.currencypipe.transform(
            amount.toString().replace(/\D/g, ''),
            'CAD',
            '',
            '1.0-0',
            'fr'
          ),
        },
        { emitEvent: false }
      );

      this.myFormSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.setValidators([Validators.required]);
      this.myFormSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterThanTenThousandValidator(),
          ])
        );
      this.myFormSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.setValidators(null);
      this.myFormSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.updateValueAndValidity();

      this.mincontbnlimit = 10000;
    }

    if (value == '116' && this.contractselection == 'No') {
      let amount: number = 10000;
      this.myFormSolidasSubscription.patchValue(
        {
          monthlycontrbtnFormControl: this.currencypipe.transform(
            amount.toString().replace(/\D/g, ''),
            'CAD',
            '',
            '1.0-0',
            'fr'
          ),
        },
        { emitEvent: false }
      );

      this.myFormSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterThanTenThousandValidator(),
          ])
        );
      this.myFormSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.setValidators(null);
      this.myFormSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.mincontbnlimit = 10000;
    } else if (value == '101' && this.contractselection == 'Yes') {
      let amount: number = 15000;

      this.myFormSolidasSubscription.patchValue(
        {
          newcontrbtnFormControl: this.currencypipe.transform(
            amount.toString().replace(/\D/g, ''),
            'CAD',
            '',
            '1.0-0',
            'fr'
          ),
        },
        { emitEvent: false }
      );

      this.myFormSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.setValidators([Validators.required]);
      this.myFormSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterThanFifteenThousandValidator(),
          ])
        );
      this.myFormSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.setValidators(null);
      this.myFormSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.updateValueAndValidity();

      this.mincontbnlimit = 15000;
    } else if (value == '101' && this.contractselection == 'No') {
      let amount: number = 15000;
      this.myFormSolidasSubscription.patchValue(
        {
          monthlycontrbtnFormControl: this.currencypipe.transform(
            amount.toString().replace(/\D/g, ''),
            'CAD',
            '',
            '1.0-0',
            'fr'
          ),
        },
        { emitEvent: false }
      );

      this.myFormSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterThanFifteenThousandValidator(),
          ])
        );
      this.myFormSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.setValidators(null);
      this.myFormSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.mincontbnlimit = 15000;
    } else if (value == '102' && this.contractselection == 'Yes') {
      let amount: number = 25000;

      this.myFormSolidasSubscription.patchValue(
        {
          newcontrbtnFormControl: this.currencypipe.transform(
            amount.toString().replace(/\D/g, ''),
            'CAD',
            '',
            '1.0-0',
            'fr'
          ),
        },
        { emitEvent: false }
      );

      this.myFormSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.setValidators([Validators.required]);
      this.myFormSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterThanTwentyFiveThousandValidator(),
          ])
        );
      this.myFormSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.setValidators(null);
      this.myFormSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.updateValueAndValidity();

      this.mincontbnlimit = 25000;
    } else if (value == '102' && this.contractselection == 'No') {
      let amount: number = 25000;
      this.myFormSolidasSubscription.patchValue(
        {
          monthlycontrbtnFormControl: this.currencypipe.transform(
            amount.toString().replace(/\D/g, ''),
            'CAD',
            '',
            '1.0-0',
            'fr'
          ),
        },
        { emitEvent: false }
      );

      this.myFormSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterThanTwentyFiveThousandValidator(),
          ])
        );
      this.myFormSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.setValidators(null);
      this.myFormSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.mincontbnlimit = 25000;
    } else if (value == '103' && this.contractselection == 'Yes') {
      let amount: number = 35000;

      this.myFormSolidasSubscription.patchValue(
        {
          newcontrbtnFormControl: this.currencypipe.transform(
            amount.toString().replace(/\D/g, ''),
            'CAD',
            '',
            '1.0-0',
            'fr'
          ),
        },
        { emitEvent: false }
      );

      this.myFormSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.setValidators([Validators.required]);
      this.myFormSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterThanThirtyFiveThousandValidator(),
          ])
        );
      this.myFormSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.setValidators(null);
      this.myFormSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.updateValueAndValidity();

      this.mincontbnlimit = 35000;
    } else if (value == '103' && this.contractselection == 'No') {
      let amount: number = 35000;
      this.myFormSolidasSubscription.patchValue(
        {
          monthlycontrbtnFormControl: this.currencypipe.transform(
            amount.toString().replace(/\D/g, ''),
            'CAD',
            '',
            '1.0-0',
            'fr'
          ),
        },
        { emitEvent: false }
      );

      this.myFormSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterThanThirtyFiveThousandValidator(),
          ])
        );
      this.myFormSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.setValidators(null);
      this.myFormSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.updateValueAndValidity();
      this.mincontbnlimit = 35000;
    } else if (value == '104' && this.contractselection == 'Yes') {
      let amount: number = 50000;

      this.myFormSolidasSubscription.patchValue(
        {
          newcontrbtnFormControl: this.currencypipe.transform(
            amount.toString().replace(/\D/g, ''),
            'CAD',
            '',
            '1.0-0',
            'fr'
          ),
        },
        { emitEvent: false }
      );

      this.myFormSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.setValidators([Validators.required]);
      this.myFormSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterThanFiftyThousandValidator(),
          ])
        );
      this.myFormSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.setValidators(null);
      this.myFormSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.updateValueAndValidity();

      this.mincontbnlimit = 50000;
    } else if (value == '104' && this.contractselection == 'No') {
      let amount: number = 50000;
      this.myFormSolidasSubscription.patchValue(
        {
          monthlycontrbtnFormControl: this.currencypipe.transform(
            amount.toString().replace(/\D/g, ''),
            'CAD',
            '',
            '1.0-0',
            'fr'
          ),
        },
        { emitEvent: false }
      );

      this.mincontbnlimit = 50000;

      this.myFormSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterThanFiftyThousandValidator(),
          ])
        );
      this.myFormSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.removeValidators([Validators.required]);
      this.myFormSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.myFormSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.setValidators(null);
      this.myFormSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.updateValueAndValidity();
    }
  }
  onContbn(value: any) {
    this.contributionvalue = Number(value.replace(/[^0-9\.]+/g, ''));
    if (this.contributionvalue < this.mincontbnlimit) {
      alert(
        'The value of the minimum monthly contribution must be greater than ' +
          this.mincontbnlimit +
          ' F CFA'
      );
    }
  }

  async onSubmit() {
    if (
      this.myFormSolidasSubscription.valid &&
      this.quotationselection == '1'
    ) {
      if (this.myFormSolidasSubscription.value.gender1FormControl == 'Female') {
        this.lifeQuoteCalcinputsobj.gender = 1;
      } else if (
        this.myFormSolidasSubscription.value.gender1FormControl == 'Male'
      ) {
        this.lifeQuoteCalcinputsobj.gender = 0;
      }

      var number = Number(
        this.myFormSolidasSubscription.value.initcontrbtn1FormControl.replace(
          /[^0-9\.]+/g,
          ''
        )
      );
      this.lifeQuoteCalcinputsobj.initialContribution = number;
      this.lifeQuoteCalcinputsobj.dOB =
        this.myFormSolidasSubscription.value.dob1FormControl;

      let exstsolidasFormControl: boolean = false;
      if (
        this.myFormSolidasSubscription.value.exstsolidasFormControl == 'Yes'
      ) {
        exstsolidasFormControl = true;
        var number = Number(
          this.myFormSolidasSubscription.value.currentcontrbtnFormControl.replace(
            /[^0-9\.]+/g,
            ''
          )
        );
        this.lifeQuoteCalcinputsobj.curntMonthContribution = number;
        var number = Number(
          this.myFormSolidasSubscription.value.newcontrbtnFormControl.replace(
            /[^0-9\.]+/g,
            ''
          )
        );
        this.lifeQuoteCalcinputsobj.newMonthContribution = number;
      } else if (
        this.myFormSolidasSubscription.value.exstsolidasFormControl == 'No'
      ) {
        exstsolidasFormControl = false;
        var number = Number(
          this.myFormSolidasSubscription.value.monthlycontrbtnFormControl.replace(
            /[^0-9\.]+/g,
            ''
          )
        );
        this.lifeQuoteCalcinputsobj.curntMonthContribution = number;
        this.lifeQuoteCalcinputsobj.newMonthContribution = 0;
      }
      this.lifeQuoteCalcinputsobj.haveExistingpolicy = exstsolidasFormControl;
      this.lifeQuoteCalcinputsobj.subscriptionType = 0;

      this.lifeQuoteCalcinputsobj.contributionStartDate =
        this.myFormSolidasSubscription.value.contrbtndate1FormControl;
      this.lifeQuoteCalcinputsobj.productcode = 92;
      this.lifeQuoteCalcinputsobj.plancode =
        this.myFormSolidasSubscription.value.death1FormControl;
      this.lifeQuoteCalcinputsobj.retirementAge =
        this.myFormSolidasSubscription.value.contlength1FormControl;

      this.lifeQuoteCalcRequest.lifeQuoteCalcinputsobj =
        this.lifeQuoteCalcinputsobj;

      let dOB: Date = this.myFormSolidasSubscription.value.dob1FormControl;
      this.lifeQuoteCalcRequest.lifeQuoteCalcinputsobj.dOB =
        this.datepipe.transform(dOB, 'yyyy-MM-dd') || '';

      let contributionStartDate: Date =
        this.myFormSolidasSubscription.value.contrbtndate1FormControl;
      this.lifeQuoteCalcRequest.lifeQuoteCalcinputsobj.contributionStartDate =
        this.datepipe.transform(contributionStartDate, 'yyyy-MM-dd') || '';
    } else if (
      this.myFormSolidasSubscription.valid &&
      this.quotationselection == '2'
    ) {
      if (this.myFormSolidasSubscription.value.gender2FormControl == 'Female') {
        this.lifeQuoteCalcinputsobj.gender = 1;
      } else if (
        this.myFormSolidasSubscription.value.gender2FormControl == 'Male'
      ) {
        this.lifeQuoteCalcinputsobj.gender = 0;
      }
      var number = Number(
        this.myFormSolidasSubscription.value.initcontrbtn2FormControl.replace(
          /[^0-9\.]+/g,
          ''
        )
      );
      this.lifeQuoteCalcinputsobj.initialContribution = number;
      this.lifeQuoteCalcinputsobj.dOB =
        this.myFormSolidasSubscription.value.dob2FormControl;
      this.lifeQuoteCalcinputsobj.contributionStartDate =
        this.myFormSolidasSubscription.value.contrbtndate2FormControl;
      var number = Number(
        this.myFormSolidasSubscription.value.termsvgFormControl.replace(
          /[^0-9\.]+/g,
          ''
        )
      );
      this.lifeQuoteCalcinputsobj.benafitsAmount = number;
      this.lifeQuoteCalcinputsobj.productcode = 92;
      this.lifeQuoteCalcinputsobj.plancode =
        this.myFormSolidasSubscription.value.death2FormControl;
      this.lifeQuoteCalcinputsobj.retirementAge =
        this.myFormSolidasSubscription.value.contlength2FormControl;
      this.lifeQuoteCalcinputsobj.subscriptionType = 1;

      this.lifeQuoteCalcRequest.lifeQuoteCalcinputsobj =
        this.lifeQuoteCalcinputsobj;

      let dOB: Date = this.myFormSolidasSubscription.value.dob2FormControl;
      this.lifeQuoteCalcRequest.lifeQuoteCalcinputsobj.dOB =
        this.datepipe.transform(dOB, 'yyyy-MM-dd') || '';

      let contributionStartDate: Date =
        this.myFormSolidasSubscription.value.contrbtndate2FormControl;
      this.lifeQuoteCalcRequest.lifeQuoteCalcinputsobj.contributionStartDate =
        this.datepipe.transform(contributionStartDate, 'yyyy-MM-dd') || '';
    }
    (
      await this.lifequotecalcservice.LifeQuoteCalc(this.lifeQuoteCalcRequest)
    ).subscribe(async (data) => {
      this.lifeQuoteCalcResponseValues = data;
      if (this.lifeQuoteCalcResponseValues.apiStatus) {
        await this.lifequotecalcservice.setSolidasSubDetails(
          this.lifeQuoteCalcResponseValues
        );
        this.aftersubmit.emit(true);
      }
    });
  }
}
