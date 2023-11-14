import { CurrencyPipe, DatePipe } from '@angular/common';
import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { DateAdapter } from '@angular/material/core';
import { QuoteGetquoteProtectaViewquoteComponent } from '../quote-getquote-protecta-viewquote/quote-getquote-protecta-viewquote.component';
import {
  LifeQuoteProtectarespReq,
  LifeQuoteProtectaresp,
} from '&app/agent-modules/models/LifeQuoteCalcProtDS';
import { CustomerServiceService } from '&app/agent-modules/services/customer-service.service';
import { LifequotecalcprotServiceService } from '&app/agent-modules/services/lifequotecalcprot-service.service';
import { ValidateDateOfBirthService } from '&app/@core/services/validateDateOfBirth-service';
import { UserService } from '&app/@core/services/user-service';

@Component({
  selector: 'app-quote-getquote-protecta-subscription',
  templateUrl: './quote-getquote-protecta-subscription.component.html',
  styleUrls: ['./quote-getquote-protecta-subscription.component.scss'],
  providers: [DatePipe, ValidateDateOfBirthService],
})
export class QuoteGetquoteProtectaSubscriptionComponent implements OnInit {
  hideRequired = 'true';
  maxDate1: Date = new Date();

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

  @Input() quoteProtectaForms: FormGroup;
  protectaSubscriptionFroms: FormGroup;

  constructor(
    private CustomerService: CustomerServiceService,
    private formBuilder: FormBuilder,
    private lifequotecalcprotservice: LifequotecalcprotServiceService,
    private datepipe: DatePipe,
    private dateAdapter: DateAdapter<Date>,
    public validateDateOfBirthService: ValidateDateOfBirthService
  ) {
    this.protectaSubscriptionFroms = this.quoteProtectaForms?.get(
      'protectaSubscriptionFroms'
    ) as FormGroup;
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
        this.quoteProtectaForms?.get('protectaSubscriptionFroms')?.patchValue({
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
        this.quoteProtectaForms?.get('protectaSubscriptionFroms')?.patchValue({
          dob1FormControl: this.customdob,
        });
      } else {
        this.dobfounddob1formcontrol = false;
      }
    } else {
      this.dobfounddob1formcontrol = false;
      this.quoteProtectaForms?.get('protectaSubscriptionFroms')?.patchValue({
        dob1FormControl: '',
      });
    }

    let maxDate1 = new Date();
    this.maxDate1.setFullYear(maxDate1.getFullYear() - 18);
  }

  ngOnDestroy() {
    this.CustomerService.setnavigatio('getquote');
  }

  onSubmit() {
    const protectaSubscriptionFromsVAlue =
      this.quoteProtectaForms.value.protectaSubscriptionForms;
    const genderType =
      protectaSubscriptionFromsVAlue.gender1FormControl === 'Male' ? 0 : 1;

    const berthOfDate = protectaSubscriptionFromsVAlue.dob1FormControl;

    const initcontrbtnFormControl =
      protectaSubscriptionFromsVAlue.initcontrbtnFormControl;

    if ( protectaSubscriptionFromsVAlue.gender1FormControl == 'Female') {
      this.lifeQuoteProtectarespReq.genderType = 1;
    } else if (
      protectaSubscriptionFromsVAlue.gender1FormControl == 'Male'
    ) {
      this.lifeQuoteProtectarespReq.genderType = 0;
    }
    this.lifeQuoteProtectarespReq.capital_garanti =
      initcontrbtnFormControl.replace(/[^0-9\.]+/g, '');

    this.lifeQuoteProtectarespReq.dob =
      this.datepipe.transform(berthOfDate, 'yyyy-MM-dd') || '';

    const protectaData = {
      agentId: 0,
      genderType: genderType,
      capital_garanti: initcontrbtnFormControl.replace(/[^0-9\.]+/g, ''),
      dob: this.datepipe.transform(berthOfDate, 'yyyy-MM-dd') || '',
    };

    this.lifequotecalcprotservice
      .LifeQuoteCalcProt(protectaData)
      .subscribe((data) => {
        this.lifeQuoteProtectaresp = data;
        if (this.lifeQuoteProtectaresp.apiStatus) {
          this.lifequotecalcprotservice.setProtSubDetails(
            this.lifeQuoteProtectaresp
          );
          this.aftersubmit.emit(true);
        }
      });
  }
}
