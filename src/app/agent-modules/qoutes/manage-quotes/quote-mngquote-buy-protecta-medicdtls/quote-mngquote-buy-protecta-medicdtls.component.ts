import {
  Insured,
  HealthResponse,
  Payment,
  LifeSubscriptionRequest,
  Files,
  BuypolicyDocuments,
  GetPolicyContractnoLifeReq,
} from "&app/agent-modules/models/subscriptionDS";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { Component, EventEmitter, Input, OnInit, Output } from "@angular/core";
import { FormGroup } from "@angular/forms";

@Component({
  selector: "app-quote-mngquote-buy-protecta-medicdtls",
  templateUrl: "./quote-mngquote-buy-protecta-medicdtls.component.html",
  styleUrls: ["./quote-mngquote-buy-protecta-medicdtls.component.scss"],
})
export class QuoteMngquoteBuyProtectaMedicdtlsComponent {
  @Output() CancerHeartValueEvent = new EventEmitter<boolean>();

  hideRequired = true;
  cancervalue = "";
  heartdiseasevalue = "";
  cancervalidation = false;
  heartvalidation = false;
  commondiseasevalidation = false;
  pulmonarydiseasevalidation = false;
  hivdiseasevalidation = false;

  insureddata: Insured = {
    identityDocumentCode: "",
    principal: false,
    sign: "",
    bloodPressure: "",
    weight: 0,
    height: 0,
    birthdate: "",
    email: "",
    phone: "",
    lastname: "",
    firstname: "",
    title: "",
    gender: "",
    identityDocumentNumber: "",
    healthResponses: [],
  };
  healthresp: HealthResponse = {
    questionCode: "",
    answer: false,
    comment: "",
  };
  arhealthresp: HealthResponse[] = [];
  payment: Payment = {
    paymentID: "",
    amount: 0,
    date: "",
    status: "",
    channelCode: "",
  };
  lifeSubscriptionRequest: LifeSubscriptionRequest = {
    subscriberEmail: "",
    planCode: 0,
    bankCode: "",
    bankBranchCode: "",
    accountNumber: "",
    monthlyContribution: 0,
    annualDeathPremium: 0,
    guaranteedCapital: 0,
    periodicity: "",
    durationOfContribution: 0,
    retirementAge: 0,
    insureds: [],
    beneficiaries: [],
    payment: this.payment,
    representativeAgentCode: "",
  };

  file: Files[] = [
    {
      content: "",
      doctype: 0,
      name: "",
    },
  ];

  buypolicyDocuments: BuypolicyDocuments = {
    files: this.file,
    sign: "",
  };
  getPolicyContractnoLifeReq: GetPolicyContractnoLifeReq = {
    customerEmail: "",
    productCode: "",
    buypolicyDocuments: this.buypolicyDocuments,
    subscriptionProductType: 0,
    lifeSubscriptionRequest: this.lifeSubscriptionRequest,
    quoteid: "",
  };

  strCancer: string;
  strHeartDisease: string;

  @Input() quoteManagerSteperForms: FormGroup;

  constructor(private quotebuyService: QuoteBuyServiceService) {}

  ddnCancerChange(value: string) {
    this.cancervalue = value;
    sessionStorage.setItem("cancervalue", JSON.stringify(this.cancervalue));
    this.cancervalidation = true;
    if (
      this.cancervalidation &&
      this.heartvalidation &&
      this.commondiseasevalidation &&
      this.pulmonarydiseasevalidation &&
      this.hivdiseasevalidation
    ) {
      this.CancerHeartValueEvent.emit(true);
    }

    if (this.cancervalue === "Yes") {
      this.strCancer = "Cancer";
      this.quotebuyService.setCancerData(this.strCancer);
    }
  }

  ddnHeartDiseaseChange(value: string) {
    this.heartdiseasevalue = value;
    console.log("12", this.heartdiseasevalue);
    sessionStorage.setItem(
      "heartdiseasevalue",
      JSON.stringify(this.heartdiseasevalue)
    );
    this.heartvalidation = true;

    if (
      this.cancervalidation &&
      this.heartvalidation &&
      this.commondiseasevalidation &&
      this.pulmonarydiseasevalidation &&
      this.hivdiseasevalidation
    ) {
      this.CancerHeartValueEvent.emit(true);
    }
  }

  heartDiseaseSelection() {
    this.strHeartDisease =
      this.quoteManagerSteperForms.value.ddnSelectHeartDisease;
    this.quotebuyService.setHeartDiseaseData(this.strHeartDisease);
  }

  ddnCommonDiseaseChange(value: boolean) {
    const comndisease = value;
    sessionStorage.setItem("commondiseasevalue", JSON.stringify(comndisease));
    this.commondiseasevalidation = true;
    if (
      this.cancervalidation &&
      this.heartvalidation &&
      this.commondiseasevalidation &&
      this.pulmonarydiseasevalidation &&
      this.hivdiseasevalidation
    ) {
      this.CancerHeartValueEvent.emit(true);
    }
  }
  ddnPulmonaryDiseaseChange(value: boolean) {
    const pulmnrydisease = value;
    sessionStorage.setItem(
      "commondiseasevalue",
      JSON.stringify(pulmnrydisease)
    );
    this.pulmonarydiseasevalidation = true;
    if (
      this.cancervalidation &&
      this.heartvalidation &&
      this.commondiseasevalidation &&
      this.pulmonarydiseasevalidation &&
      this.hivdiseasevalidation
    ) {
      this.CancerHeartValueEvent.emit(true);
    }
  }
  ddnHivDiseaseChange(value: boolean) {
    const hivdisease = value;
    sessionStorage.setItem("commondiseasevalue", JSON.stringify(hivdisease));
    this.hivdiseasevalidation = true;
    if (
      this.cancervalidation &&
      this.heartvalidation &&
      this.commondiseasevalidation &&
      this.pulmonarydiseasevalidation &&
      this.hivdiseasevalidation
    ) {
      this.CancerHeartValueEvent.emit(true);
    }
  }

  ddnQuestionAnswer(answer: string, questioncode: string) {
    const temphealthresp: HealthResponse = {
      questionCode: "",
      answer: false,
      comment: "",
    };

    if (answer === "Yes") {
      temphealthresp.answer = true;
    } else if (answer === "No") {
      temphealthresp.answer = false;
    }

    temphealthresp.questionCode = questioncode;
    let flag = 0;
    this.arhealthresp.forEach(element => {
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
      this.getPolicyContractnoLifeReq.lifeSubscriptionRequest?.insureds[0];

    this.insureddata.bloodPressure = this.quoteManagerSteperForms.value.numBP;
    this.insureddata.height = Number(
      this.quoteManagerSteperForms.value.numHeight
    );
    this.insureddata.weight = Number(
      this.quoteManagerSteperForms.value.numWeight
    );
    this.insureddata.healthResponses = [];
    this.insureddata.healthResponses = this.arhealthresp;
    this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.insureds = [];
    this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.insureds[0] =
      this.insureddata;

    this.quotebuyService.g_fnSetprotectabuyreq(
      JSON.stringify(this.getPolicyContractnoLifeReq)
    );
  }
}
