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
import { QuoteGetquoteProtectaViewquoteComponent } from '../quote-getquote-protecta-viewquote/quote-getquote-protecta-viewquote.component';
import {
  LifeQuoteProtectarespReq,
  LifeQuoteProtectaresp,
} from '&app/agent-modules/models/LifeQuoteCalcProtDS';
import { CustomerServiceService } from '&app/agent-modules/services/customer-service.service';
import { LifequotecalcprotServiceService } from '&app/agent-modules/services/lifequotecalcprot-service.service';
import { ValidateDateOfBirthService } from '&app/@core/services/validateDateOfBirth-service';

@Component({
  selector: 'app-quote-getquote-protecta-subscription',
  templateUrl: './quote-getquote-protecta-subscription.component.html',
  styleUrls: ['./quote-getquote-protecta-subscription.component.scss'],
  providers: [DatePipe,ValidateDateOfBirthService],
})
export class QuoteGetquoteProtectaSubscriptionComponent implements OnInit {
  hideRequired = 'true';
  maxDate1: Date = new Date();
  myFormProtectaSubscription = this.formBuilder.group({
    genderFormControl: new FormControl(''),
    initcontrbtnFormControl: new FormControl(''),
    dob1FormControl: new FormControl(''),
  });

  lifeQuoteProtectarespReq: LifeQuoteProtectarespReq = {
    agentId: 0,
    genderType: 0,
    capital_garanti: 0,
    dob: '',
  };
  customerdob: string = '';
  customdob: any;
  dobcustomer: boolean = false;

  dobfounddob1formcontrol: boolean = false;
  lifeQuoteProtectaresp: LifeQuoteProtectaresp;
  dobform: boolean;

  @ViewChild(QuoteGetquoteProtectaViewquoteComponent)
  childQuoteGetquoteProtectaViewquote: QuoteGetquoteProtectaViewquoteComponent;
  @Output()
  inputChanged: EventEmitter<boolean> = new EventEmitter<boolean>();
  @Output() aftersubmit: EventEmitter<boolean> = new EventEmitter<boolean>();
  @Input()
  load: QuoteGetquoteProtectaViewquoteComponent;

  constructor(
    private CustomerService: CustomerServiceService,
    private formBuilder: FormBuilder,
    private lifequotecalcprotservice: LifequotecalcprotServiceService,
    private datepipe: DatePipe,
    private currencypipe: CurrencyPipe,
    private dateAdapter: DateAdapter<Date>,
    public validateDateOfBirthService :ValidateDateOfBirthService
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
        this.myFormProtectaSubscription.patchValue({
          dob1FormControl: this.customdob,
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
        this.myFormProtectaSubscription.patchValue({
          dob1FormControl: this.customdob,
        });
      } else {
        this.dobfounddob1formcontrol = false;
      }
    } else {
      this.dobfounddob1formcontrol = false;
      this.myFormProtectaSubscription.patchValue({
        dob1FormControl: '',
      });
    }

    let maxDate1 = new Date();
    this.maxDate1.setFullYear(maxDate1.getFullYear() - 18);

    this.myFormProtectaSubscription.valueChanges.subscribe((form) => {
      if (form.initcontrbtnFormControl) {
        this.myFormProtectaSubscription.patchValue(
          {
            initcontrbtnFormControl: this.currencypipe.transform(
              form.initcontrbtnFormControl.replace(/\D/g, ''),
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

    this.myFormProtectaSubscription
      .get('genderFormControl')
      ?.setValidators([Validators.required]);
    this.myFormProtectaSubscription
      .get('initcontrbtnFormControl')
      ?.setValidators(
        Validators.compose([
          Validators.required,
          this.lifequotecalcprotservice.greaterThanTenLakhValidator(),
        ])
      );
    this.myFormProtectaSubscription
      .get('dob1FormControl')
      ?.setValidators([Validators.required]);
    this.myFormProtectaSubscription.updateValueAndValidity();

    this.myFormProtectaSubscription.valueChanges.subscribe((selectedValue) => {
      if (this.myFormProtectaSubscription.valid) {
        this.inputChanged.emit(true);
      } else {
        this.inputChanged.emit(false);
      }
    });
  }

  ngOnDestroy() {
    this.CustomerService.setnavigatio('getquote');
  }

  async onSubmit() {
    if (this.myFormProtectaSubscription.valid) {
      if (
        this.myFormProtectaSubscription.value.gender1FormControl == 'Female'
      ) {
        this.lifeQuoteProtectarespReq.genderType = 1;
      } else if (
        this.myFormProtectaSubscription.value.gender1FormControl == 'Male'
      ) {
        this.lifeQuoteProtectarespReq.genderType = 0;
      }

      const number = Number(
        this.myFormProtectaSubscription.value.initcontrbtnFormControl.replace(
          /[^0-9\.]+/g,
          ''
        )
      );

      this.lifeQuoteProtectarespReq.capital_garanti = number;
      this.lifeQuoteProtectarespReq.dob =
        this.myFormProtectaSubscription.value.dob1FormControl;
      let dOB: Date = this.myFormProtectaSubscription.value.dob1FormControl;
      this.lifeQuoteProtectarespReq.dob =
        this.datepipe.transform(dOB, 'yyyy-MM-dd') || '';
    }

    await this.lifequotecalcprotservice
      .LifeQuoteCalcProt(this.lifeQuoteProtectarespReq)
      .subscribe(async (data) => {
        this.lifeQuoteProtectaresp = data;
        if (this.lifeQuoteProtectaresp.apiStatus) {
          await this.lifequotecalcprotservice.setProtSubDetails(
            this.lifeQuoteProtectaresp
          );
          this.aftersubmit.emit(true);
        }
      });
  }
}
