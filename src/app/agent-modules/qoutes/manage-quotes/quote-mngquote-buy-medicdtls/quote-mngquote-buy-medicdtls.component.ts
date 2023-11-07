import { ProductCode } from '&app/agent-modules/models';
import {
  Payment,
  LifeSubscriptionRequest,
  Insured,
  HealthResponse,
  Files,
  BuypolicyDocuments,
  GetPolicyContractnoLifeReq,
} from '&app/agent-modules/models/subscriptionDS';
import { QuoteBuyServiceService } from '&app/agent-modules/services/quote-buy-service.service';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { RepresentativeAgentDto } from 'src/app/Model/authModelDS';

@Component({
  selector: 'app-quote-mngquote-buy-medicdtls',
  templateUrl: './quote-mngquote-buy-medicdtls.component.html',
  styleUrls: ['./quote-mngquote-buy-medicdtls.component.scss'],
})
export class QuoteMngquoteBuyMedicdtlsComponent implements OnInit {
  @Output() CancerHeartValueEvent = new EventEmitter<boolean>();

  productcode: any;

  agentDtls: RepresentativeAgentDto = {
    id: 0,
    codedp: '',
    nameagent: '',
    phone: '',
    email: '',
    typeAgent: '',
    active: false,
    nomPS: '',
    codeAgency: '',
  };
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
  cancervalue: string = '';
  heartdiseasevalue: string = '';
  cancervalidation: boolean = false;
  heartvalidation: boolean = false;
  commondiseasevalidation: boolean = false;
  pulmonarydiseasevalidation: boolean = false;
  hivdiseasevalidation: boolean = false;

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

  ngOnInit() {
    // this.arhealthresp=this.quotebuyService.getquestionanswerinfo();
  }

  ddnCancerChange(value: string) {
    this.cancervalue = value;
    sessionStorage.setItem('cancervalue', JSON.stringify(this.cancervalue));
    this.cancervalidation = true;
    if (
      this.cancervalidation  &&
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
      this.quotebuyService.setCancerData(this.strCancer);
    }
  }

  ddnHeartDiseaseChange(value: string) {
    this.heartdiseasevalue = value;

    sessionStorage.setItem(
      'heartdiseasevalue',
      JSON.stringify(this.heartdiseasevalue)
    );
    this.heartvalidation = true;

    if (
      this.cancervalidation &&
      this.heartvalidation  &&
      this.commondiseasevalidation  &&
      this.pulmonarydiseasevalidation &&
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
    this.commondiseasevalidation = true;
    if (
      this.cancervalidation &&
      this.heartvalidation &&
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
    this.pulmonarydiseasevalidation = true;
    if (
      this.cancervalidation  &&
      this.heartvalidation &&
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
    this.hivdiseasevalidation=true;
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
    console.log('answer', answer);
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
    this.productcode = sessionStorage.getItem('prodtcode') || '';
    if (this.productcode === ProductCode.AZ_ASSUR_SOLIDAS) {
      this.getPolicyContractnoLifeReq = JSON.parse(
        this.quotebuyService.g_fnGetsolidasbuyreq()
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
      sessionStorage.setItem(
        'BP',
        JSON.stringify(this.fGmedicDtls.value.numBP)
      );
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
      this.quotebuyService.g_fnSetsolidasbuyreq(
        JSON.stringify(this.getPolicyContractnoLifeReq)
      );
    } else if (this.productcode === ProductCode.AZ_ASSUR_ETUDES) {
      this.getPolicyContractnoLifeReq = JSON.parse(
        this.quotebuyService.g_fnGetetudessbuyreq()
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
      sessionStorage.setItem(
        'BP',
        JSON.stringify(this.fGmedicDtls.value.numBP)
      );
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

      this.quotebuyService.g_fnSetetudessbuyreq(
        JSON.stringify(this.getPolicyContractnoLifeReq)
      );
    }
  }
}
