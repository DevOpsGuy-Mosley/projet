import {
  Insured,
  HealthResponse,
  Payment,
  LifeSubscriptionRequest,
  Files,
  BuypolicyDocuments,
  GetPolicyContractnoLifeReq,
} from '&app/agent-modules/models/subscriptionDS';
import { QuoteBuyServiceService } from '&app/agent-modules/services/quote-buy-service.service';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-quote-mngquote-buy-protecta-medicdtls',
  templateUrl: './quote-mngquote-buy-protecta-medicdtls.component.html',
  styleUrls: ['./quote-mngquote-buy-protecta-medicdtls.component.scss'],
})
export class QuoteMngquoteBuyProtectaMedicdtlsComponent implements OnInit {
  @Output() CancerHeartValueEvent = new EventEmitter<boolean>();

  hideRequired: boolean = true;
  cancervalue: string = '';
  heartdiseasevalue: string = '';
  cancervalidation: boolean = false;
  heartvalidation: boolean = false;
  commondiseasevalidation: boolean = false;
  pulmonarydiseasevalidation: boolean = false;
  hivdiseasevalidation: boolean = false;

  insureddata: Insured = {
    identityDocumentCode: '',
    principal: false,
    sign: '',
    bloodPressure: '',
    weight: 0,
    height: 0,
    birthdate: '',
    email: '',
    phone: '',
    lastname: '',
    firstname: '',
    title: '',
    gender: '',
    identityDocumentNumber: '',
    healthResponses: [],
  };
  healthresp: HealthResponse = {
    questionCode: '',
    answer: false,
    comment: '',
  };
  arhealthresp: HealthResponse[] = [];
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

  fGmedicDtls = this.formBuilder.group({
    numHeight: new FormControl(
      '',
      Validators.compose([
        Validators.minLength(1),
        Validators.maxLength(3),
        Validators.pattern('^[0-9]*$'),
      ])
    ),
    numWeight: new FormControl(
      '',
      Validators.compose([
        Validators.minLength(1),
        Validators.maxLength(3),
        Validators.pattern('^[0-9]*$'),
      ])
    ),
    numBP: new FormControl(''),
    ddnCancer: new FormControl(''),
    ddnHeartDisease: new FormControl(''),
    ddnSelectHeartDisease: new FormControl(''),
    ddnCommonDisease: new FormControl(''),
    ddnPulmonryDisease: new FormControl(''),
    ddnHiv: new FormControl(''),
  });

  strCancer: string;
  strHeartDisease: string;

  constructor(
    private formBuilder: FormBuilder,
    private quotebuyService: QuoteBuyServiceService
  ) {}

  ngOnInit(): void {}

  ddnCancerChange(value: string) {
    this.cancervalue = value;
    sessionStorage.setItem('cancervalue', JSON.stringify(this.cancervalue));
    this.cancervalidation = true;
    if (
      this.cancervalidation &&
      this.heartvalidation  &&
      this.commondiseasevalidation  &&
      this.pulmonarydiseasevalidation  &&
      this.hivdiseasevalidation
    ) {
      this.CancerHeartValueEvent.emit(true);
    } else {
    }

    if (this.cancervalue === 'Yes') {
      this.strCancer = 'Cancer';
      console.log('cancer', this.strCancer);
      this.quotebuyService.setCancerData(this.strCancer);
    }
  }

  ddnHeartDiseaseChange(value: string) {
    this.heartdiseasevalue = value;
    console.log('12', this.heartdiseasevalue);
    sessionStorage.setItem(
      'heartdiseasevalue',
      JSON.stringify(this.heartdiseasevalue)
    );
    this.heartvalidation = true;

    if (
      this.cancervalidation  &&
      this.heartvalidation  &&
      this.commondiseasevalidation &&
      this.pulmonarydiseasevalidation  &&
      this.hivdiseasevalidation 
    ) {
      this.CancerHeartValueEvent.emit(true);
    } else {
    }
  }

  heartDiseaseSelection() {
    this.strHeartDisease = this.fGmedicDtls.value.ddnSelectHeartDisease;
    this.quotebuyService.setHeartDiseaseData(this.strHeartDisease);
  }
  
  ddnCommonDiseaseChange(value: boolean) {
    let comndisease: boolean;
    comndisease = value;
    sessionStorage.setItem('commondiseasevalue', JSON.stringify(comndisease));
    this.commondiseasevalidation = true;
    if (
      this.cancervalidation &&
      this.heartvalidation  &&
      this.commondiseasevalidation &&
      this.pulmonarydiseasevalidation &&
      this.hivdiseasevalidation 
    ) {
      this.CancerHeartValueEvent.emit(true);
    } else {
    }
  }
  ddnPulmonaryDiseaseChange(value: boolean) {
    let pulmnrydisease: boolean;
    pulmnrydisease = value;
    sessionStorage.setItem(
      'commondiseasevalue',
      JSON.stringify(pulmnrydisease)
    );
    this.pulmonarydiseasevalidation = true;
    if (
      this.cancervalidation &&
      this.heartvalidation  &&
      this.commondiseasevalidation  &&
      this.pulmonarydiseasevalidation  &&
      this.hivdiseasevalidation
    ) {
      this.CancerHeartValueEvent.emit(true);
    } else {
    }
  }
  ddnHivDiseaseChange(value: boolean) {
    let hivdisease: boolean;
    hivdisease = value;
    sessionStorage.setItem('commondiseasevalue', JSON.stringify(hivdisease));
    this.hivdiseasevalidation = true;
    if (
      this.cancervalidation&&
      this.heartvalidation &&
      this.commondiseasevalidation &&
      this.pulmonarydiseasevalidation &&
      this.hivdiseasevalidation
    ) {
      this.CancerHeartValueEvent.emit(true);
    } else {
    }
  }
  chkaccept(checkaccept: boolean) {}

  ddnQuestionAnswer(answer: string, questioncode: string) {
    let temphealthresp: HealthResponse = {
      questionCode: '',
      answer: false,
      comment: '',
    };

    if (answer === 'Yes') {
      temphealthresp.answer = true;
    } else if (answer === 'No') {
      temphealthresp.answer = false;
    }
 
    temphealthresp.questionCode = questioncode;
    let flag = 0;
    this.arhealthresp.forEach((element) => {
      if (element.questionCode === questioncode) {
        element.answer = temphealthresp.answer;
        flag = 1;
      }
    });
    if (!flag) {
      this.arhealthresp.push(temphealthresp);
    }
  }

  onSubmitHealthDetails() {
    this.getPolicyContractnoLifeReq = JSON.parse(
      this.quotebuyService.g_fnGetprotectabuyreq()
    );

    this.insureddata =
      this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.insureds[0];

    this.insureddata.bloodPressure = this.fGmedicDtls.value.numBP;
    this.insureddata.height = Number(this.fGmedicDtls.value.numHeight);
    this.insureddata.weight = Number(this.fGmedicDtls.value.numWeight);
    this.insureddata.healthResponses = [];
    this.insureddata.healthResponses = this.arhealthresp;
    this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.insureds = [];
    this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.insureds[0] =
      this.insureddata;

    sessionStorage.setItem(
      'height',
      JSON.stringify(this.fGmedicDtls.value.numHeight)
    );
    sessionStorage.setItem(
      'weight',
      JSON.stringify(this.fGmedicDtls.value.numWeight)
    );
    sessionStorage.setItem('BP', JSON.stringify(this.fGmedicDtls.value.numBP));
    sessionStorage.setItem(
      'cancer',
      JSON.stringify(this.fGmedicDtls.value.ddnCancer)
    );
    sessionStorage.setItem(
      'heartdisease',
      JSON.stringify(this.fGmedicDtls.value.ddnHeartDisease)
    );
    sessionStorage.setItem(
      'commondisease',
      JSON.stringify(this.fGmedicDtls.value.ddnCommonDisease)
    );
    sessionStorage.setItem(
      'pulmonarydisease',
      JSON.stringify(this.fGmedicDtls.value.ddnPulmonryDisease)
    );
    sessionStorage.setItem(
      'hiv',
      JSON.stringify(this.fGmedicDtls.value.ddnHiv)
    );

    this.quotebuyService.g_fnSetprotectabuyreq(
      JSON.stringify(this.getPolicyContractnoLifeReq)
    );
  }
}
