import { JwtService } from '&app/@core/services/jwt-service';
import { UserModels } from '&app/@shares';
import {
  Payment,
  LifeSubscriptionRequest,
  Files,
  BuypolicyDocuments,
  GetPolicyContractnoLifeReq,
} from '&app/agent-modules/models/subscriptionDS';
import { QuoteBuyServiceService } from '&app/agent-modules/services/quote-buy-service.service';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import { CookieService } from 'ngx-cookie-service';

@Component({
  selector: 'app-quote-mngquote-buy-agentinfo',
  templateUrl: './quote-mngquote-buy-agentinfo.component.html',
  styleUrls: ['./quote-mngquote-buy-agentinfo.component.scss'],
})
export class QuoteMngquoteBuyAgentinfoComponent implements OnInit {
  @Output()
  inputChanged: EventEmitter<boolean> = new EventEmitter<boolean>();
  hideRequired: boolean = true;

  agentDtls:UserModels;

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
  productcode: any;

  myFormBuyAgentInfo = this.formBuilder.group({
    agentcodeFormControl: new FormControl(''),
  });

  constructor(
    private formBuilder: FormBuilder,
    private quotebuyService: QuoteBuyServiceService,
    private jwtService: JwtService,
    private cookieService: CookieService
  ) {}

  ngOnInit(): void {
    this.agentDtls = JSON.parse(this.cookieService.get('CURRENT_USER'))
    this.productcode = sessionStorage.getItem('prodtcode') || '';

    if (this.productcode == 92) {
      this.myFormBuyAgentInfo.patchValue({
        agentcodeFormControl: this.agentDtls.codedp,
      });
      console.log(this.agentDtls);
    } else if (this.productcode == 91) {
      this.myFormBuyAgentInfo.patchValue({
        agentcodeFormControl: this.agentDtls.codedp,
      });
      console.log(this.agentDtls);
    } else if (this.productcode == 12) {
      this.myFormBuyAgentInfo.patchValue({
        agentcodeFormControl: this.agentDtls.codedp,
      });
      console.log(this.agentDtls);
    } else if (this.productcode == 11) {
      this.myFormBuyAgentInfo.patchValue({
        agentcodeFormControl: this.agentDtls.codedp,
      });
      console.log(this.agentDtls);
    }
  }

  fnAgentInfo() {
    this.productcode = sessionStorage.getItem('prodtcode') || '';

    if (this.productcode == 92) {
      if (this.myFormBuyAgentInfo.valid) {
        this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.representativeAgentCode =
          this.myFormBuyAgentInfo.value.agentcodeFormControl;
        this.quotebuyService.g_fnSetsolidasbuyreq(
          JSON.stringify(this.getPolicyContractnoLifeReq)
        );
        console.log(
          'vij',
          this.getPolicyContractnoLifeReq.lifeSubscriptionRequest
            .representativeAgentCode
        );
      }
    } else if (this.productcode == 91) {
      if (this.myFormBuyAgentInfo.valid) {
        this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.representativeAgentCode =
          this.myFormBuyAgentInfo.value.agentcodeFormControl;
        this.quotebuyService.g_fnSetetudessbuyreq(
          JSON.stringify(this.getPolicyContractnoLifeReq)
        );
      }
    } else if (this.productcode == 12) {
      if (this.myFormBuyAgentInfo.valid) {
        this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.representativeAgentCode =
          this.myFormBuyAgentInfo.value.agentcodeFormControl;
        this.quotebuyService.g_fnSetretraitebuyreq(
          JSON.stringify(this.getPolicyContractnoLifeReq)
        );
      }
    } else if (this.productcode == 11) {
      if (this.myFormBuyAgentInfo.valid) {
        this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.representativeAgentCode =
          this.myFormBuyAgentInfo.value.agentcodeFormControl;
        this.quotebuyService.g_fnSetprotectabuyreq(
          JSON.stringify(this.getPolicyContractnoLifeReq)
        );
      }
    }
  }
}
