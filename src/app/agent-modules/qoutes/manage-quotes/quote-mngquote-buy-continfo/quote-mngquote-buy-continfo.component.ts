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
import { CurrencyPipe } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'app-quote-mngquote-buy-continfo',
  templateUrl: './quote-mngquote-buy-continfo.component.html',
  styleUrls: ['./quote-mngquote-buy-continfo.component.scss'],
})
export class QuoteMngquoteBuyContinfoComponent implements OnInit {
  @Input() quoteManagerSteperForms: FormGroup;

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

  constructor(
    private quotebuyService: QuoteBuyServiceService,
    private currencypipe: CurrencyPipe
  ) {}

  ngOnInit() {
    this.initializeForm();
    if (localStorage.getItem('QUOTE_DETAILS')) {
      this.viewLifeQuoteResp = JSON.parse(
        localStorage.getItem('QUOTE_DETAILS')!
      );
    }
  }

  initializeForm() {
    this.quoteManagerSteperForms.get('contractInfoForms')?.setValue({
      paymentfreq: '',
      payableamt: '',
    });
  }

  onPaymentFreq(value: any) {
    this.productcode = sessionStorage.getItem('prodtcode') || '';
    const productcodeToNumber = Number(this.productcode);
    if (productcodeToNumber === ProductCode.AZ_ASSUR_ETUDES) {
      if (
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.lifeQuoteCalcinputsObj
          .haveExistingpolicy &&
        !this.viewLifeQuoteResp?.lifeQuoteCalcObj?.subscriptionType
      ) {
        if (value === 'MONTHLY') {
          this.monthlyamt = this.viewLifeQuoteResp?.lifeQuoteCalcObj.newContr;
        } else if (value === 'QUARTERLY') {
          let quarterly: number =
            this.viewLifeQuoteResp?.lifeQuoteCalcObj?.newContr * 3;
          this.monthlyamt = quarterly;
        } else if (value === 'BIANNUAL') {
          let semesterly: number =
            this.viewLifeQuoteResp?.lifeQuoteCalcObj?.newContr * 6;
          this.monthlyamt = semesterly;
        } else if (value === 'YEARLY') {
          let yearly: number =
            this.viewLifeQuoteResp?.lifeQuoteCalcObj?.newContr * 12;
          this.monthlyamt = yearly;
        }
      } else if (
        !this.viewLifeQuoteResp?.lifeQuoteCalcObj?.lifeQuoteCalcinputsObj
          .haveExistingpolicy &&
        !this.viewLifeQuoteResp?.lifeQuoteCalcObj?.subscriptionType
      ) {
        if (value === 'MONTHLY') {
          this.monthlyamt =
            this.viewLifeQuoteResp?.lifeQuoteCalcObj?.curntContr;
        } else if (value === 'QUARTERLY') {
          let quarterly: number =
            this.viewLifeQuoteResp?.lifeQuoteCalcObj?.curntContr * 3;
          this.monthlyamt = quarterly;
        } else if (value === 'BIANNUAL') {
          let semesterly: number =
            this.viewLifeQuoteResp?.lifeQuoteCalcObj?.curntContr * 6;
          this.monthlyamt = semesterly;
        } else if (value === 'YEARLY') {
          let yearly: number =
            this.viewLifeQuoteResp?.lifeQuoteCalcObj?.curntContr * 12;
          this.monthlyamt = yearly;
        }
      } else if (
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.subscriptionType == 1
      ) {
        if (value === 'MONTHLY') {
          this.monthlyamt =
            this.viewLifeQuoteResp?.lifeQuoteCalcObj?.benefitTermSav;
        } else if (value === 'QUARTERLY') {
          let quarterly: number =
            this.viewLifeQuoteResp?.lifeQuoteCalcObj?.benefitTermSav * 3;
          this.monthlyamt = quarterly;
        } else if (value === 'BIANNUAL') {
          let semesterly: number =
            this.viewLifeQuoteResp?.lifeQuoteCalcObj?.benefitTermSav * 6;
          this.monthlyamt = semesterly;
        } else if (value === 'YEARLY') {
          let yearly: number =
            this.viewLifeQuoteResp?.lifeQuoteCalcObj?.benefitTermSav * 12;
          this.monthlyamt = yearly;
        }
      }
    }

    if (productcodeToNumber === ProductCode.AZ_ASSUR_ETUDES) {
      if (
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.lifeQuoteCalcinputsObj
          .haveExistingpolicy &&
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.subscriptionType == 0
      ) {
        if (value === 'MONTHLY') {
          this.monthlyamt = this.viewLifeQuoteResp?.lifeQuoteCalcObj?.newContr;
        } else if (value === 'QUARTERLY') {
          let quarterly: number =
            this.viewLifeQuoteResp?.lifeQuoteCalcObj?.newContr * 3;
          this.monthlyamt = quarterly;
        } else if (value === 'BIANNUAL') {
          let semesterly: number =
            this.viewLifeQuoteResp?.lifeQuoteCalcObj?.newContr * 6;
          this.monthlyamt = semesterly;
        } else if (value === 'YEARLY') {
          let yearly: number =
            this.viewLifeQuoteResp?.lifeQuoteCalcObj?.newContr * 12;
          this.monthlyamt = yearly;
        }
      } else if (
        !this.viewLifeQuoteResp?.lifeQuoteCalcObj?.lifeQuoteCalcinputsObj
          .haveExistingpolicy &&
        !this.viewLifeQuoteResp?.lifeQuoteCalcObj?.subscriptionType
      ) {
        if (value === 'MONTHLY') {
          this.monthlyamt =
            this.viewLifeQuoteResp?.lifeQuoteCalcObj?.curntContr;
        } else if (value === 'QUARTERLY') {
          let quarterly: number =
            this.viewLifeQuoteResp?.lifeQuoteCalcObj?.curntContr * 3;
          this.monthlyamt = quarterly;
        } else if (value === 'BIANNUAL') {
          let semesterly: number =
            this.viewLifeQuoteResp?.lifeQuoteCalcObj?.curntContr * 6;
          this.monthlyamt = semesterly;
        } else if (value === 'YEARLY') {
          let yearly: number =
            this.viewLifeQuoteResp?.lifeQuoteCalcObj?.curntContr * 12;
          this.monthlyamt = yearly;
        }
      } else if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.subscriptionType) {
        if (value === 'MONTHLY') {
          this.monthlyamt =
            this.viewLifeQuoteResp?.lifeQuoteCalcObj?.benefitTermSav;
        } else if (value === 'QUARTERLY') {
          let quarterly: number =
            this.viewLifeQuoteResp?.lifeQuoteCalcObj?.benefitTermSav * 3;
          this.monthlyamt = quarterly;
        } else if (value === 'BIANNUAL') {
          let semesterly: number =
            this.viewLifeQuoteResp?.lifeQuoteCalcObj?.benefitTermSav * 6;
          this.monthlyamt = semesterly;
        } else if (value === 'YEARLY') {
          let yearly: number =
            this.viewLifeQuoteResp?.lifeQuoteCalcObj?.benefitTermSav * 12;
          this.monthlyamt = yearly;
        }
      }
    } else if (productcodeToNumber === ProductCode.AZ_ASSUR_RETRAITE) {
      if (
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.lifeQuoteCalcinputsObj
          .haveExistingpolicy &&
        !this.viewLifeQuoteResp?.lifeQuoteCalcObj?.subscriptionType
      ) {
        if (value === 'MONTHLY') {
          this.monthlyamt = this.viewLifeQuoteResp?.lifeQuoteCalcObj?.newContr;
        } else if (value === 'QUARTERLY') {
          let quarterly: number =
            this.viewLifeQuoteResp?.lifeQuoteCalcObj?.newContr * 3;
          this.monthlyamt = quarterly;
        } else if (value === 'BIANNUAL') {
          let semesterly: number =
            this.viewLifeQuoteResp?.lifeQuoteCalcObj?.newContr * 6;
          this.monthlyamt = semesterly;
        } else if (value === 'YEARLY') {
          let yearly: number =
            this.viewLifeQuoteResp?.lifeQuoteCalcObj?.newContr * 12;
          this.monthlyamt = yearly;
        }
      } else if (
        !this.viewLifeQuoteResp?.lifeQuoteCalcObj?.lifeQuoteCalcinputsObj
          .haveExistingpolicy &&
        !this.viewLifeQuoteResp?.lifeQuoteCalcObj?.subscriptionType
      ) {
        if (value === 'MONTHLY') {
          this.monthlyamt =
            this.viewLifeQuoteResp?.lifeQuoteCalcObj?.curntContr;
        } else if (value === 'QUARTERLY') {
          let quarterly: number =
            this.viewLifeQuoteResp?.lifeQuoteCalcObj?.curntContr * 3;
          this.monthlyamt = quarterly;
        } else if (value === 'BIANNUAL') {
          let semesterly: number =
            this.viewLifeQuoteResp?.lifeQuoteCalcObj?.curntContr * 6;
          this.monthlyamt = semesterly;
        } else if (value === 'YEARLY') {
          let yearly: number =
            this.viewLifeQuoteResp?.lifeQuoteCalcObj?.curntContr * 12;
          this.monthlyamt = yearly;
        }
      } else if (
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.subscriptionType == 1
      ) {
        if (value === 'MONTHLY') {
          this.monthlyamt =
            this.viewLifeQuoteResp?.lifeQuoteCalcObj?.benefitTermSav;
        } else if (value === 'QUARTERLY') {
          let quarterly: number =
            this.viewLifeQuoteResp?.lifeQuoteCalcObj?.benefitTermSav * 3;
          this.monthlyamt = quarterly;
        } else if (value === 'BIANNUAL') {
          let semesterly: number =
            this.viewLifeQuoteResp?.lifeQuoteCalcObj?.benefitTermSav * 6;
          this.monthlyamt = semesterly;
        } else if (value === 'YEARLY') {
          let yearly: number =
            this.viewLifeQuoteResp?.lifeQuoteCalcObj?.benefitTermSav * 12;
          this.monthlyamt = yearly;
        }
      }
    }
  }

  onSubmitContratInfo() {
    this.productcode = sessionStorage.getItem('prodtcode') || '';
    const productcodeToNumber = Number(this.productcode);
    this.quoteManagerSteperForms
      .get('contractInfoForms')
      ?.get('paymentfreq')
      ?.markAsTouched();

    this.quoteManagerSteperForms
      .get('contractInfoForms')
      ?.get('paymentfreq')
      ?.updateValueAndValidity();

      this.quoteManagerSteperForms.get('contractInfoForms')?.setValue({
        payableamt:this.monthlyamt,
      });

    if (productcodeToNumber === ProductCode.AZ_ASSUR_SOLIDAS &&  this.quotebuyService.g_fnGetsolidasbuyreq()!==null) {
      this.getPolicyContractnoLifeReq = JSON.parse(
        this.quotebuyService.g_fnGetsolidasbuyreq()
      );

      const payableamt = this.monthlyamt.toString();

      this.quoteManagerSteperForms.get('contractInfoForms')?.setValue({
        payableamt: this.currencypipe.transform(
          payableamt.replace(/\D/g, '').replace(/^ +/, ''),
          'CAD',
          '',
          '1.0-0',
          'fr'
        ),
      });

      this.quotebuyService.g_fnSetsolidasbuyreq(
        JSON.stringify(this.getPolicyContractnoLifeReq)
      );
    } else if (productcodeToNumber === ProductCode.AZ_ASSUR_ETUDES) {
      if (
        sessionStorage.getItem('etudesbuyreq') !== null &&
        this.quotebuyService.g_fnGetetudessbuyreq() !== null
      ){
        this.getPolicyContractnoLifeReq = JSON.parse(
          this.quotebuyService.g_fnGetetudessbuyreq()
        );
        this.getPolicyContractnoLifeReq.lifeSubscriptionRequest = JSON.parse(
          sessionStorage.getItem('etudesbuyreq') || ''
        );
      }
      

      const payableamt = this.monthlyamt.toString();
      this.quoteManagerSteperForms.get('contractInfoForms')?.setValue({
        payableamt: this.currencypipe.transform(
          payableamt.replace(/\D/g, '').replace(/^ +/, ''),
          'CAD',
          '',
          '1.0-0',
          'fr'
        ),
      });
      sessionStorage.setItem(
        'etudesbuyreq',
        JSON.stringify(this.getPolicyContractnoLifeReq)
      );
      this.quotebuyService.g_fnSetetudessbuyreq(
        JSON.stringify(this.getPolicyContractnoLifeReq)
      );
    } else if (productcodeToNumber === ProductCode.AZ_ASSUR_RETRAITE) {
      if (
        sessionStorage.getItem('retraitebuyreq') !== null &&
        this.quotebuyService.g_fnGetretraitebuyreq() !== null
      ) {
        this.getPolicyContractnoLifeReq.lifeSubscriptionRequest = JSON.parse(
          sessionStorage.getItem('retraitebuyreq')?? ''
        );

        if(this.quotebuyService.g_fnGetretraitebuyreq()!==null){
          this.getPolicyContractnoLifeReq = JSON.parse(
            this.quotebuyService.g_fnGetretraitebuyreq()??""
          );
        }
       
      }

      const payableamt = this.monthlyamt.toString();

      this.quoteManagerSteperForms.get('contractInfoForms')?.setValue({
        payableamt: this.currencypipe.transform(
          payableamt.replace(/\D/g, '').replace(/^ +/, ''),
          'CAD',
          '',
          '1.0-0',
          'fr'
        ),
      });

      sessionStorage.setItem(
        'retraitebuyreq',
        JSON.stringify(this.getPolicyContractnoLifeReq)
      );

      this.quotebuyService.g_fnSetretraitebuyreq(
        JSON.stringify(this.getPolicyContractnoLifeReq)
      );
    }
  }
}
