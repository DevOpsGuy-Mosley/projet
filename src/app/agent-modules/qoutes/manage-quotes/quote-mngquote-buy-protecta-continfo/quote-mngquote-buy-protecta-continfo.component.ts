import { CommonService } from '&app/agent-modules/commonutilservices/common.service';
import { ViewprotectaQuoteResp } from '&app/agent-modules/models/QuotesDS';
import {
  Payment,
  LifeSubscriptionRequest,
  Files,
  BuypolicyDocuments,
  GetPolicyContractnoLifeReq,
} from '&app/agent-modules/models/subscriptionDS';
import { QuoteBuyServiceService } from '&app/agent-modules/services/quote-buy-service.service';
import { QuoteServiceService } from '&app/agent-modules/services/quote-service.service';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-quote-mngquote-buy-protecta-continfo',
  templateUrl: './quote-mngquote-buy-protecta-continfo.component.html',
  styleUrls: ['./quote-mngquote-buy-protecta-continfo.component.scss'],
})
export class QuoteMngquoteBuyProtectaContinfoComponent implements OnInit {
  hideRequired: boolean = true;
  productcode: any;
  viewprotectaQuoteResp: ViewprotectaQuoteResp;

  payment: Payment = {
    paymentID: '',
    amount: 0,
    date: '',
    status: '',
    channelCode: '',
  };
  lifeSubscriptionRequest: LifeSubscriptionRequest = {
    subscriberEmail: '',
    planCode: 0,
    bankCode: '',
    bankBranchCode: '',
    accountNumber: '',
    monthlyContribution: 0,
    annualDeathPremium: 0,
    guaranteedCapital: 0,
    periodicity: '',
    durationOfContribution: 0,
    retirementAge: 0,
    insureds: [],
    beneficiaries: [],
    payment: this.payment,
    representativeAgentCode: '',
  };

  file: Files[] = [
    {
      content: '',
      doctype: 0,
      name: '',
    },
  ];

  buypolicyDocuments: BuypolicyDocuments = {
    files: this.file,
    sign: '',
  };
  getPolicyContractnoLifeReq: GetPolicyContractnoLifeReq = {
    customerEmail: '',
    productCode: '',
    buypolicyDocuments: this.buypolicyDocuments,
    subscriptionProductType: 0,
    lifeSubscriptionRequest: this.lifeSubscriptionRequest,
    quoteid: '',
  };

  effectiveDate: any;
  dueDate: any;

  @Input() quoteManagerSteperForms: FormGroup;

  constructor(
    private datepipe: DatePipe,
    private formBuilder: FormBuilder,
    private commonService: CommonService,
    private quoteservice: QuoteServiceService,
    private currencypipe: CurrencyPipe,
    private quotebuyService: QuoteBuyServiceService
  ) {}

  ngOnInit(): void {
    this.viewprotectaQuoteResp = this.quoteservice.getProtectaQuoteDetails();
    this.quoteManagerSteperForms.get('contractInfoForms')?.patchValue({
      numAnualPremium: "",
      numGuranteedCapital: ""
    });
  }

  dueDateSelection(effectiveDate: any) {
    this.effectiveDate = effectiveDate;
    const [day, month, year] = this.effectiveDate.split('/');
    const date = new Date(+year + 1, +month - 1, +day);
    this.dueDate = this.datepipe.transform(date, 'yyyy-MM-dd') || '';
    sessionStorage.setItem('effdate', this.effectiveDate);
    sessionStorage.setItem('duedate', this.dueDate);
  }

  onSubmitContratInfo() {
    this.quoteManagerSteperForms.get('contractInfoForms')?.patchValue({
      ddnDueDate:this.dueDate,
    });
    this.getPolicyContractnoLifeReq = JSON.parse(
      this.quotebuyService.g_fnGetprotectabuyreq()
    );
    this.quotebuyService.g_fnSetprotectabuyreq(
      JSON.stringify(this.getPolicyContractnoLifeReq)
    );
  }
}
