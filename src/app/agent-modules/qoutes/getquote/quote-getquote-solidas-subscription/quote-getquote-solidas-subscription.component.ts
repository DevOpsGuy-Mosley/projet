import { CurrencyPipe, DatePipe } from '@angular/common';
import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DateAdapter } from '@angular/material/core';
import { QuoteGetquoteSolidasViewquoteComponent } from '../quote-getquote-solidas-viewquote/quote-getquote-solidas-viewquote.component';
import {
  LifeQuoteCalcinputs,
  LifeQuoteCalcRequest,
  LifeQuoteCalcResponseValues,
} from '&app/agent-modules/models/LifeQuoteCalcDS';
import { CustomerServiceService } from '&app/agent-modules/services/customer-service.service';
import { LifequotecalcServiceService } from '&app/agent-modules/services/lifequotecalc-service.service';
import { ValidateDateOfBirthService } from '&app/@core/services/validateDateOfBirth-service';

@Component({
  selector: 'app-quote-getquote-solidas-subscription',
  templateUrl: './quote-getquote-solidas-subscription.component.html',
  styleUrls: ['./quote-getquote-solidas-subscription.component.scss'],
  providers: [DatePipe,ValidateDateOfBirthService],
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

  formSolidasSubscription:FormGroup

  dobform: boolean;

  constructor(
    private CustomerService: CustomerServiceService,
    private formBuilder: FormBuilder,
    private lifequotecalcservice: LifequotecalcServiceService,
    private datepipe: DatePipe,
    private currencypipe: CurrencyPipe,
    private dateAdapter: DateAdapter<Date>,
    public validateDateOfBirthService :ValidateDateOfBirthService
  ) {
    this.dateAdapter.setLocale('en-GB');
    this.handleSolidasSubscriptionForm()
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
        this.formSolidasSubscription.patchValue({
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
        this.formSolidasSubscription.patchValue({
          dob1FormControl: this.customdob,
          dob2FormControl: this.customdob,
        });
      } else {
        this.dobfounddob1formcontrol = false;
      }
    } else {
      this.dobfounddob1formcontrol = false;
      this.formSolidasSubscription.patchValue({
        dob1FormControl: '',
        dob2FormControl: '',
      });
    }

    this.formSolidasSubscription
      .get('gender1FormControl')
      ?.setValidators([Validators.required]);
    this.formSolidasSubscription
      .get('dob1FormControl')
      ?.setValidators([Validators.required]);
    this.formSolidasSubscription
      .get('contlength1FormControl')
      ?.setValidators([Validators.required]);
    this.formSolidasSubscription
      .get('death1FormControl')
      ?.setValidators([Validators.required]);
    this.formSolidasSubscription
      .get('exstsolidasFormControl')
      ?.setValidators([Validators.required]);
    this.formSolidasSubscription
      .get('contrbtndate1FormControl')
      ?.setValidators([Validators.required]);
    this.formSolidasSubscription.updateValueAndValidity();

    this.formSolidasSubscription.valueChanges.subscribe((selectedValue) => {
      if (this.formSolidasSubscription.valid) {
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

    this.formSolidasSubscription.valueChanges.subscribe((form) => {
      if (form.initcontrbtn1FormControl) {
        this.formSolidasSubscription.patchValue(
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
        this.formSolidasSubscription.patchValue(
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
        this.formSolidasSubscription.patchValue(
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
        this.formSolidasSubscription.patchValue(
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
        this.formSolidasSubscription.patchValue(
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
        this.formSolidasSubscription.patchValue(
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

    if (this.formSolidasSubscription.valid) {
      this.inputChanged.emit(true);
    } else {
      this.inputChanged.emit(false);
    }

    this.formSolidasSubscription.valueChanges.subscribe((selectedValue) => {
      if (this.formSolidasSubscription.valid) {
        this.inputChanged.emit(true);
      } else {
        this.inputChanged.emit(false);
      }
    });

    if (this.quotationselection == '1') {
      this.formSolidasSubscription
        .get('gender1FormControl')
        ?.setValidators([Validators.required]);
      this.formSolidasSubscription
        .get('gender1FormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('dob1FormControl')
        ?.setValidators([Validators.required]);
      this.formSolidasSubscription
        .get('dob1FormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('contlength1FormControl')
        ?.setValidators([Validators.required]);
      this.formSolidasSubscription
        .get('contlength1FormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('death1FormControl')
        ?.setValidators([Validators.required]);
      this.formSolidasSubscription
        .get('death1FormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('exstsolidasFormControl')
        ?.setValidators([Validators.required]);
      this.formSolidasSubscription
        .get('exstsolidasFormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('contrbtndate1FormControl')
        ?.setValidators([Validators.required]);
      this.formSolidasSubscription
        .get('contrbtndate1FormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('gender2FormControl')
        ?.removeValidators([Validators.required]);
      this.formSolidasSubscription
        .get('gender2FormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('dob2FormControl')
        ?.removeValidators([Validators.required]);
      this.formSolidasSubscription
        .get('dob2FormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('contlength2FormControl')
        ?.removeValidators([Validators.required]);
      this.formSolidasSubscription
        .get('contlength2FormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('death2FormControl')
        ?.removeValidators([Validators.required]);
      this.formSolidasSubscription
        .get('death2FormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('contrbtndate2FormControl')
        ?.removeValidators([Validators.required]);
      this.formSolidasSubscription
        .get('contrbtndate2FormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('termsvgFormControl')
        ?.removeValidators([Validators.required]);
      this.formSolidasSubscription
        .get('termsvgFormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription.updateValueAndValidity();
    } else if (this.quotationselection == '2') {
      this.formSolidasSubscription
        .get('gender2FormControl')
        ?.setValidators([Validators.required]);
      this.formSolidasSubscription
        .get('gender2FormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('dob2FormControl')
        ?.setValidators([Validators.required]);
      this.formSolidasSubscription
        .get('dob2FormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('contlength2FormControl')
        ?.setValidators([Validators.required]);
      this.formSolidasSubscription
        .get('contlength2FormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('death2FormControl')
        ?.setValidators([Validators.required]);
      this.formSolidasSubscription
        .get('death2FormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('contrbtndate2FormControl')
        ?.setValidators([Validators.required]);
      this.formSolidasSubscription
        .get('contrbtndate2FormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('termsvgFormControl')
        ?.setValidators([Validators.required]);
      this.formSolidasSubscription
        .get('termsvgFormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('gender1FormControl')
        ?.removeValidators([Validators.required]);
      this.formSolidasSubscription
        .get('gender1FormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('dob1FormControl')
        ?.removeValidators([Validators.required]);
      this.formSolidasSubscription
        .get('dob1FormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('contlength1FormControl')
        ?.removeValidators([Validators.required]);
      this.formSolidasSubscription
        .get('contlength1FormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('death1FormControl')
        ?.removeValidators([Validators.required]);
      this.formSolidasSubscription
        .get('death1FormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('exstsolidasFormControl')
        ?.removeValidators([Validators.required]);
      this.formSolidasSubscription
        .get('exstsolidasFormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('contrbtndate1FormControl')
        ?.removeValidators([Validators.required]);
      this.formSolidasSubscription
        .get('contrbtndate1FormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription.updateValueAndValidity();
    }
  }

  onPolicyChange(value: string) {
    this.contractselection = value;

    if (this.formSolidasSubscription.valid) {
      this.inputChanged.emit(true);
    } else {
      this.inputChanged.emit(false);
    }

    this.formSolidasSubscription.valueChanges.subscribe((selectedValue) => {
      if (this.formSolidasSubscription.valid) {
        this.inputChanged.emit(true);
      } else {
        this.inputChanged.emit(false);
      }
    });

    if (this.quotationselection == '1' && this.contractselection == 'Yes') {
      this.mincontbnlimit = 10000;
      this.formSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.setValidators([Validators.required]);
      this.formSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterThanTenThousandValidator(),
          ])
        );
      this.formSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.setValidators(null);
      this.formSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.updateValueAndValidity();
    } else if (
      this.quotationselection == '1' &&
      this.contractselection == 'No'
    ) {
      this.mincontbnlimit = 10000;

      this.formSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterThanTenThousandValidator(),
          ])
        );
      this.formSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.removeValidators([Validators.required]);
      this.formSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.setValidators(null);
      this.formSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.updateValueAndValidity();
    }
  }

  onDeathChange(value: any) {
    if (this.formSolidasSubscription.valid) {
      this.inputChanged.emit(true);
    } else {
      this.inputChanged.emit(false);
    }

    this.formSolidasSubscription.valueChanges.subscribe((selectedValue) => {
      if (this.formSolidasSubscription.valid) {
        this.inputChanged.emit(true);
      } else {
        this.inputChanged.emit(false);
      }
    });

    if (value == '116' && this.contractselection == 'Yes') {
      let amount: number = 10000;

      this.formSolidasSubscription.patchValue(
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

      this.formSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.setValidators([Validators.required]);
      this.formSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterThanTenThousandValidator(),
          ])
        );
      this.formSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.setValidators(null);
      this.formSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.updateValueAndValidity();

      this.mincontbnlimit = 10000;
    }

    if (value == '116' && this.contractselection == 'No') {
      let amount: number = 10000;
      this.formSolidasSubscription.patchValue(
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

      this.formSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterThanTenThousandValidator(),
          ])
        );
      this.formSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.removeValidators([Validators.required]);
      this.formSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.setValidators(null);
      this.formSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.mincontbnlimit = 10000;
    } else if (value == '101' && this.contractselection == 'Yes') {
      let amount: number = 15000;

      this.formSolidasSubscription.patchValue(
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

      this.formSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.setValidators([Validators.required]);
      this.formSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterThanFifteenThousandValidator(),
          ])
        );
      this.formSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.setValidators(null);
      this.formSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.updateValueAndValidity();

      this.mincontbnlimit = 15000;
    } else if (value == '101' && this.contractselection == 'No') {
      let amount: number = 15000;
      this.formSolidasSubscription.patchValue(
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

      this.formSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterThanFifteenThousandValidator(),
          ])
        );
      this.formSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.removeValidators([Validators.required]);
      this.formSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.setValidators(null);
      this.formSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.mincontbnlimit = 15000;
    } else if (value == '102' && this.contractselection == 'Yes') {
      let amount: number = 25000;

      this.formSolidasSubscription.patchValue(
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

      this.formSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.setValidators([Validators.required]);
      this.formSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterThanTwentyFiveThousandValidator(),
          ])
        );
      this.formSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.setValidators(null);
      this.formSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.updateValueAndValidity();

      this.mincontbnlimit = 25000;
    } else if (value == '102' && this.contractselection == 'No') {
      let amount: number = 25000;
      this.formSolidasSubscription.patchValue(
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

      this.formSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterThanTwentyFiveThousandValidator(),
          ])
        );
      this.formSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.removeValidators([Validators.required]);
      this.formSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.setValidators(null);
      this.formSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.mincontbnlimit = 25000;
    } else if (value == '103' && this.contractselection == 'Yes') {
      let amount: number = 35000;

      this.formSolidasSubscription.patchValue(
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

      this.formSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.setValidators([Validators.required]);
      this.formSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterThanThirtyFiveThousandValidator(),
          ])
        );
      this.formSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.setValidators(null);
      this.formSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.updateValueAndValidity();

      this.mincontbnlimit = 35000;
    } else if (value == '103' && this.contractselection == 'No') {
      let amount: number = 35000;
      this.formSolidasSubscription.patchValue(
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

      this.formSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterThanThirtyFiveThousandValidator(),
          ])
        );
      this.formSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.removeValidators([Validators.required]);
      this.formSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.setValidators(null);
      this.formSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.updateValueAndValidity();
      this.mincontbnlimit = 35000;
    } else if (value == '104' && this.contractselection == 'Yes') {
      let amount: number = 50000;

      this.formSolidasSubscription.patchValue(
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

      this.formSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.setValidators([Validators.required]);
      this.formSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterThanFiftyThousandValidator(),
          ])
        );
      this.formSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.setValidators(null);
      this.formSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.updateValueAndValidity();

      this.mincontbnlimit = 50000;
    } else if (value == '104' && this.contractselection == 'No') {
      let amount: number = 50000;
      this.formSolidasSubscription.patchValue(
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

      this.formSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterThanFiftyThousandValidator(),
          ])
        );
      this.formSolidasSubscription
        .get('monthlycontrbtnFormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.removeValidators([Validators.required]);
      this.formSolidasSubscription
        .get('currentcontrbtnFormControl')
        ?.updateValueAndValidity();

      this.formSolidasSubscription
        .get('newcontrbtnFormControl')
        ?.setValidators(null);
      this.formSolidasSubscription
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
      this.formSolidasSubscription.valid &&
      this.quotationselection == '1'
    ) {
      if (this.formSolidasSubscription.value.gender1FormControl == 'Female') {
        this.lifeQuoteCalcinputsobj.gender = 1;
      } else if (
        this.formSolidasSubscription.value.gender1FormControl == 'Male'
      ) {
        this.lifeQuoteCalcinputsobj.gender = 0;
      }

      var number = Number(
        this.formSolidasSubscription.value.initcontrbtn1FormControl.replace(
          /[^0-9\.]+/g,
          ''
        )
      );
      this.lifeQuoteCalcinputsobj.initialContribution = number;
      this.lifeQuoteCalcinputsobj.dOB =
        this.formSolidasSubscription.value.dob1FormControl;

      let exstsolidasFormControl: boolean = false;
      if (
        this.formSolidasSubscription.value.exstsolidasFormControl == 'Yes'
      ) {
        exstsolidasFormControl = true;
        var number = Number(
          this.formSolidasSubscription.value.currentcontrbtnFormControl.replace(
            /[^0-9\.]+/g,
            ''
          )
        );
        this.lifeQuoteCalcinputsobj.curntMonthContribution = number;
        var number = Number(
          this.formSolidasSubscription.value.newcontrbtnFormControl.replace(
            /[^0-9\.]+/g,
            ''
          )
        );
        this.lifeQuoteCalcinputsobj.newMonthContribution = number;
      } else if (
        this.formSolidasSubscription.value.exstsolidasFormControl == 'No'
      ) {
        exstsolidasFormControl = false;
        var number = Number(
          this.formSolidasSubscription.value.monthlycontrbtnFormControl.replace(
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
        this.formSolidasSubscription.value.contrbtndate1FormControl;
      this.lifeQuoteCalcinputsobj.productcode = 92;
      this.lifeQuoteCalcinputsobj.plancode =
        this.formSolidasSubscription.value.death1FormControl;
      this.lifeQuoteCalcinputsobj.retirementAge =
        this.formSolidasSubscription.value.contlength1FormControl;

      this.lifeQuoteCalcRequest.lifeQuoteCalcinputsobj =
        this.lifeQuoteCalcinputsobj;

      let dOB: Date = this.formSolidasSubscription.value.dob1FormControl;
      this.lifeQuoteCalcRequest.lifeQuoteCalcinputsobj.dOB =
        this.datepipe.transform(dOB, 'yyyy-MM-dd') || '';

      let contributionStartDate: Date =
        this.formSolidasSubscription.value.contrbtndate1FormControl;
      this.lifeQuoteCalcRequest.lifeQuoteCalcinputsobj.contributionStartDate =
        this.datepipe.transform(contributionStartDate, 'yyyy-MM-dd') || '';
    } else if (
      this.formSolidasSubscription.valid &&
      this.quotationselection == '2'
    ) {
      if (this.formSolidasSubscription.value.gender2FormControl == 'Female') {
        this.lifeQuoteCalcinputsobj.gender = 1;
      } else if (
        this.formSolidasSubscription.value.gender2FormControl == 'Male'
      ) {
        this.lifeQuoteCalcinputsobj.gender = 0;
      }
      var number = Number(
        this.formSolidasSubscription.value.initcontrbtn2FormControl.replace(
          /[^0-9\.]+/g,
          ''
        )
      );
      this.lifeQuoteCalcinputsobj.initialContribution = number;
      this.lifeQuoteCalcinputsobj.dOB =
        this.formSolidasSubscription.value.dob2FormControl;
      this.lifeQuoteCalcinputsobj.contributionStartDate =
        this.formSolidasSubscription.value.contrbtndate2FormControl;
      var number = Number(
        this.formSolidasSubscription.value.termsvgFormControl.replace(
          /[^0-9\.]+/g,
          ''
        )
      );
      this.lifeQuoteCalcinputsobj.benafitsAmount = number;
      this.lifeQuoteCalcinputsobj.productcode = 92;
      this.lifeQuoteCalcinputsobj.plancode =
        this.formSolidasSubscription.value.death2FormControl;
      this.lifeQuoteCalcinputsobj.retirementAge =
        this.formSolidasSubscription.value.contlength2FormControl;
      this.lifeQuoteCalcinputsobj.subscriptionType = 1;

      this.lifeQuoteCalcRequest.lifeQuoteCalcinputsobj =
        this.lifeQuoteCalcinputsobj;

      let dOB: Date = this.formSolidasSubscription.value.dob2FormControl;
      this.lifeQuoteCalcRequest.lifeQuoteCalcinputsobj.dOB =
        this.datepipe.transform(dOB, 'yyyy-MM-dd') || '';

      let contributionStartDate: Date =
        this.formSolidasSubscription.value.contrbtndate2FormControl;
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


  handleSolidasSubscriptionForm(){
  this.formSolidasSubscription=  this.formBuilder.group({
      gender1FormControl:[""],
      initcontrbtn1FormControl:["0"],
      dob1FormControl: [""],
      contlength1FormControl:["10"],
      death1FormControl: [""],
      exstsolidasFormControl: [""],
      currentcontrbtnFormControl: [""],
      newcontrbtnFormControl: ["10000"],
      monthlycontrbtnFormControl: ["10000"],
      contrbtndate1FormControl:[""],
      gender2FormControl: [''],
      initcontrbtn2FormControl: [''],
      dob2FormControl: [''],
      contlength2FormControl: ['10'],
      death2FormControl: [''],
      contrbtndate2FormControl: [''],
      termsvgFormControl: [''],
    });
  }
}
