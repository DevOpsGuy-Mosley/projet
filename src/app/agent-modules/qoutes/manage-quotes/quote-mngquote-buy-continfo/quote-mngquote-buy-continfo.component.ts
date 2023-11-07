import { ProductCode } from '&app/agent-modules/models';
import { ViewLifeQuoteResp } from '&app/agent-modules/models/QuotesDS';
import {
  Payment,
  LifeSubscriptionRequest,
  Files,
  BuypolicyDocuments,
  GetPolicyContractnoLifeReq,
} from '&app/agent-modules/models/subscriptionDS';
import { QuoteBuyServiceService } from '&app/agent-modules/services/quote-buy-service.service';
import { QuoteServiceService } from '&app/agent-modules/services/quote-service.service';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';

@Component({
  selector: 'app-quote-mngquote-buy-continfo',
  templateUrl: './quote-mngquote-buy-continfo.component.html',
  styleUrls: ['./quote-mngquote-buy-continfo.component.scss'],
})
export class QuoteMngquoteBuyContinfoComponent implements OnInit {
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

  hideRequired: boolean = true;

  viewLifeQuoteResp: ViewLifeQuoteResp;
  monthlyamt: number = 0;
  productcode: any;

  FGBuyContInfo = this.formBuilder.group({
    paymentfreqFormControl: new FormControl(''),
    numPayableAmount: new FormControl(''),
  });

  constructor(
    private formBuilder: FormBuilder,
    private quoteservice: QuoteServiceService,
    private quotebuyService: QuoteBuyServiceService
  ) {}

  ngOnInit(): void {}

  onPaymentFreq(value: any) {
    this.viewLifeQuoteResp = this.quoteservice.getLifeQuoteDetails();
    this.productcode = sessionStorage.getItem('prodtcode') || '';

    if (this.productcode === ProductCode.AZ_ASSUR_ETUDES) {
      if (
        this.viewLifeQuoteResp.lifeQuoteCalcObj.lifeQuoteCalcinputsObj
          .haveExistingpolicy &&
        !this.viewLifeQuoteResp.lifeQuoteCalcObj.subscriptionType
      ) {
        if (value === 'MONTHLY') {
          this.monthlyamt = this.viewLifeQuoteResp.lifeQuoteCalcObj.newContr;
        } else if (value === 'QUARTERLY') {
          let quarterly: number =
            this.viewLifeQuoteResp.lifeQuoteCalcObj.newContr * 3;
          this.monthlyamt = quarterly;
        } else if (value === 'BIANNUAL') {
          let semesterly: number =
            this.viewLifeQuoteResp.lifeQuoteCalcObj.newContr * 6;
          this.monthlyamt = semesterly;
        } else if (value === 'YEARLY') {
          let yearly: number =
            this.viewLifeQuoteResp.lifeQuoteCalcObj.newContr * 12;
          this.monthlyamt = yearly;
        }
      } else if (
        !this.viewLifeQuoteResp.lifeQuoteCalcObj.lifeQuoteCalcinputsObj
          .haveExistingpolicy &&
        !this.viewLifeQuoteResp.lifeQuoteCalcObj.subscriptionType
      ) {
        if (value === 'MONTHLY') {
          this.monthlyamt = this.viewLifeQuoteResp.lifeQuoteCalcObj.curntContr;
        } else if (value === 'QUARTERLY') {
          let quarterly: number =
            this.viewLifeQuoteResp.lifeQuoteCalcObj.curntContr * 3;
          this.monthlyamt = quarterly;
        } else if (value === 'BIANNUAL') {
          let semesterly: number =
            this.viewLifeQuoteResp.lifeQuoteCalcObj.curntContr * 6;
          this.monthlyamt = semesterly;
        } else if (value === 'YEARLY') {
          let yearly: number =
            this.viewLifeQuoteResp.lifeQuoteCalcObj.curntContr * 12;
          this.monthlyamt = yearly;
        }
      } else if (
        this.viewLifeQuoteResp.lifeQuoteCalcObj.subscriptionType == 1
      ) {
        if (value === 'MONTHLY') {
          this.monthlyamt =
            this.viewLifeQuoteResp.lifeQuoteCalcObj.benefitTermSav;
        } else if (value === 'QUARTERLY') {
          let quarterly: number =
            this.viewLifeQuoteResp.lifeQuoteCalcObj.benefitTermSav * 3;
          this.monthlyamt = quarterly;
        } else if (value === 'BIANNUAL') {
          let semesterly: number =
            this.viewLifeQuoteResp.lifeQuoteCalcObj.benefitTermSav * 6;
          this.monthlyamt = semesterly;
        } else if (value === 'YEARLY') {
          let yearly: number =
            this.viewLifeQuoteResp.lifeQuoteCalcObj.benefitTermSav * 12;
          this.monthlyamt = yearly;
        }
      }
    }

    if (this.productcode === ProductCode.AZ_ASSUR_ETUDES) {
      if (
        this.viewLifeQuoteResp.lifeQuoteCalcObj.lifeQuoteCalcinputsObj
          .haveExistingpolicy &&
        this.viewLifeQuoteResp.lifeQuoteCalcObj.subscriptionType == 0
      ) {
        if (value === 'MONTHLY') {
          this.monthlyamt = this.viewLifeQuoteResp.lifeQuoteCalcObj.newContr;
        } else if (value === 'QUARTERLY') {
          let quarterly: number =
            this.viewLifeQuoteResp.lifeQuoteCalcObj.newContr * 3;
          this.monthlyamt = quarterly;
        } else if (value === 'BIANNUAL') {
          let semesterly: number =
            this.viewLifeQuoteResp.lifeQuoteCalcObj.newContr * 6;
          this.monthlyamt = semesterly;
        } else if (value === 'YEARLY') {
          let yearly: number =
            this.viewLifeQuoteResp.lifeQuoteCalcObj.newContr * 12;
          this.monthlyamt = yearly;
        }
      } else if (
        !this.viewLifeQuoteResp.lifeQuoteCalcObj.lifeQuoteCalcinputsObj
          .haveExistingpolicy &&
        !this.viewLifeQuoteResp.lifeQuoteCalcObj.subscriptionType
      ) {
        if (value === 'MONTHLY') {
          this.monthlyamt = this.viewLifeQuoteResp.lifeQuoteCalcObj.curntContr;
        } else if (value === 'QUARTERLY') {
          let quarterly: number =
            this.viewLifeQuoteResp.lifeQuoteCalcObj.curntContr * 3;
          this.monthlyamt = quarterly;
        } else if (value === 'BIANNUAL') {
          let semesterly: number =
            this.viewLifeQuoteResp.lifeQuoteCalcObj.curntContr * 6;
          this.monthlyamt = semesterly;
        } else if (value === 'YEARLY') {
          let yearly: number =
            this.viewLifeQuoteResp.lifeQuoteCalcObj.curntContr * 12;
          this.monthlyamt = yearly;
        }
      } else if (
        this.viewLifeQuoteResp.lifeQuoteCalcObj.subscriptionType
      ) {
        if (value === 'MONTHLY') {
          this.monthlyamt =
            this.viewLifeQuoteResp.lifeQuoteCalcObj.benefitTermSav;
        } else if (value === 'QUARTERLY') {
          let quarterly: number =
            this.viewLifeQuoteResp.lifeQuoteCalcObj.benefitTermSav * 3;
          this.monthlyamt = quarterly;
        } else if (value === 'BIANNUAL') {
          let semesterly: number =
            this.viewLifeQuoteResp.lifeQuoteCalcObj.benefitTermSav * 6;
          this.monthlyamt = semesterly;
        } else if (value === 'YEARLY') {
          let yearly: number =
            this.viewLifeQuoteResp.lifeQuoteCalcObj.benefitTermSav * 12;
          this.monthlyamt = yearly;
        }
      }
    } else if (this.productcode === ProductCode.AZ_ASSUR_RETRAITE ) {
      console.log('rrr');
      if (
        this.viewLifeQuoteResp.lifeQuoteCalcObj.lifeQuoteCalcinputsObj
          .haveExistingpolicy &&
        !this.viewLifeQuoteResp.lifeQuoteCalcObj.subscriptionType 
      ) {
        if (value === 'MONTHLY') {
          this.monthlyamt = this.viewLifeQuoteResp.lifeQuoteCalcObj.newContr;
        } else if (value === 'QUARTERLY') {
          let quarterly: number =
            this.viewLifeQuoteResp.lifeQuoteCalcObj.newContr * 3;
          this.monthlyamt = quarterly;
        } else if (value === 'BIANNUAL') {
          let semesterly: number =
            this.viewLifeQuoteResp.lifeQuoteCalcObj.newContr * 6;
          this.monthlyamt = semesterly;
        } else if (value === 'YEARLY') {
          let yearly: number =
            this.viewLifeQuoteResp.lifeQuoteCalcObj.newContr * 12;
          this.monthlyamt = yearly;
        }
      } else if (
        !this.viewLifeQuoteResp.lifeQuoteCalcObj.lifeQuoteCalcinputsObj
          .haveExistingpolicy &&
        !this.viewLifeQuoteResp.lifeQuoteCalcObj.subscriptionType
      ) {
        if (value === 'MONTHLY') {
          this.monthlyamt = this.viewLifeQuoteResp.lifeQuoteCalcObj.curntContr;
        } else if (value === 'QUARTERLY') {
          let quarterly: number =
            this.viewLifeQuoteResp.lifeQuoteCalcObj.curntContr * 3;
          this.monthlyamt = quarterly;
        } else if (value === 'BIANNUAL') {
          let semesterly: number =
            this.viewLifeQuoteResp.lifeQuoteCalcObj.curntContr * 6;
          this.monthlyamt = semesterly;
        } else if (value === 'YEARLY') {
          let yearly: number =
            this.viewLifeQuoteResp.lifeQuoteCalcObj.curntContr * 12;
          this.monthlyamt = yearly;
        }
      } else if (
        this.viewLifeQuoteResp.lifeQuoteCalcObj.subscriptionType == 1
      ) {
        if (value === 'MONTHLY') {
          this.monthlyamt =
            this.viewLifeQuoteResp.lifeQuoteCalcObj.benefitTermSav;
        } else if (value === 'QUARTERLY') {
          let quarterly: number =
            this.viewLifeQuoteResp.lifeQuoteCalcObj.benefitTermSav * 3;
          this.monthlyamt = quarterly;
        } else if (value === 'BIANNUAL') {
          let semesterly: number =
            this.viewLifeQuoteResp.lifeQuoteCalcObj.benefitTermSav * 6;
          this.monthlyamt = semesterly;
        } else if (value === 'YEARLY') {
          let yearly: number =
            this.viewLifeQuoteResp.lifeQuoteCalcObj.benefitTermSav * 12;
          this.monthlyamt = yearly;
        }
      }
    }
  }

  onSubmitContratInfo() {
    this.productcode = sessionStorage.getItem('prodtcode') || '';

    if (this.productcode === ProductCode.AZ_ASSUR_SOLIDAS) {
      this.getPolicyContractnoLifeReq = JSON.parse(
        this.quotebuyService.g_fnGetsolidasbuyreq()
      );
      this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.periodicity =
        this.FGBuyContInfo.value.paymentfreqFormControl;
      sessionStorage.setItem(
        'paymentfreq',
        JSON.stringify(this.FGBuyContInfo.value.paymentfreqFormControl)
      );
      sessionStorage.setItem('payableamt', JSON.stringify(this.monthlyamt));

      this.quotebuyService.g_fnSetsolidasbuyreq(
        JSON.stringify(this.getPolicyContractnoLifeReq)
      );
    } else if (this.productcode === ProductCode.AZ_ASSUR_ETUDES) {
      this.getPolicyContractnoLifeReq = JSON.parse(
        this.quotebuyService.g_fnGetetudessbuyreq()
      );
      // this.getPolicyContractnoLifeReq.lifeSubscriptionRequest=JSON.parse(sessionStorage.getItem('etudesbuyreq')||'');
      this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.periodicity =
        this.FGBuyContInfo.value.paymentfreqFormControl;
      sessionStorage.setItem(
        'paymentfreq',
        JSON.stringify(this.FGBuyContInfo.value.paymentfreqFormControl)
      );
      sessionStorage.setItem('payableamt', JSON.stringify(this.monthlyamt));
      // sessionStorage.setItem('etudesbuyreq', JSON.stringify(this.getPolicyContractnoLifeReq));
      this.quotebuyService.g_fnSetetudessbuyreq(
        JSON.stringify(this.getPolicyContractnoLifeReq)
      );
    } else if (this.productcode === ProductCode.AZ_ASSUR_RETRAITE) {
      // this.getPolicyContractnoLifeReq.lifeSubscriptionRequest=JSON.parse(sessionStorage.getItem('retraitebuyreq')||'');
      this.getPolicyContractnoLifeReq = JSON.parse(
        this.quotebuyService.g_fnGetretraitebuyreq()
      );
      this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.periodicity =
        this.FGBuyContInfo.value.paymentfreqFormControl;
      sessionStorage.setItem(
        'paymentfreq',
        JSON.stringify(this.FGBuyContInfo.value.paymentfreqFormControl)
      );
      sessionStorage.setItem('payableamt', JSON.stringify(this.monthlyamt));
      // sessionStorage.setItem('retraitebuyreq', JSON.stringify(this.getPolicyContractnoLifeReq));
      this.quotebuyService.g_fnSetretraitebuyreq(
        JSON.stringify(this.getPolicyContractnoLifeReq)
      );
    }
  }
}
