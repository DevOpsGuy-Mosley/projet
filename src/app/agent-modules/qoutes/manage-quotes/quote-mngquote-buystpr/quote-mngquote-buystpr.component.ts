import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { MatStepper } from "@angular/material/stepper";
import { MessageService } from "primeng/api";
import { RepresentativeAgentDto } from "src/app/Model/authModelDS";
import { QuoteMngquoteBuyAgentinfoComponent } from "../quote-mngquote-buy-agentinfo/quote-mngquote-buy-agentinfo.component";
import { QuoteMngquoteBuyBenfdtlsComponent } from "../quote-mngquote-buy-benfdtls/quote-mngquote-buy-benfdtls.component";
import { QuoteMngquoteBuyContinfoComponent } from "../quote-mngquote-buy-continfo/quote-mngquote-buy-continfo.component";
import { QuoteMngquoteBuyMedicdtlsComponent } from "../quote-mngquote-buy-medicdtls/quote-mngquote-buy-medicdtls.component";
import { QuoteMngquoteBuyPaysummaryLifeComponent } from "../quote-mngquote-buy-paysummary-life/quote-mngquote-buy-paysummary-life.component";
import { QuoteMngquoteBuyPrsnlinfoComponent } from "../quote-mngquote-buy-prsnlinfo/quote-mngquote-buy-prsnlinfo.component";
import { QuoteMngquoteBuySummaryComponent } from "../quote-mngquote-buy-summary/quote-mngquote-buy-summary.component";
import { CustomerResp, CustomerDS } from "&app/agent-modules/models/CustomerDS";
import {
  Payment,
  LifeSubscriptionRequest,
  Files,
  BuypolicyDocuments,
  GetPolicyContractnoLifeReq,
  PaymentFees,
} from "&app/agent-modules/models/subscriptionDS";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ViewLifeQuoteResp } from "&app/agent-modules/models";
import { UserService } from "&app/@core/services/user-service";
import { UserModule } from "&app/@shares";

@Component({
  selector: "app-quote-mngquote-buystpr",
  templateUrl: "./quote-mngquote-buystpr.component.html",
  styleUrls: ["./quote-mngquote-buystpr.component.scss"],
  providers: [MessageService],
})
export class QuoteMngquoteBuystprComponent implements OnInit, OnDestroy {
  @ViewChild("stepper") myStepper: MatStepper;
  @ViewChild(QuoteMngquoteBuyAgentinfoComponent)
  childQuoteMngquoteBuyAgentinfo: QuoteMngquoteBuyAgentinfoComponent;
  @ViewChild(QuoteMngquoteBuyPrsnlinfoComponent)
  childQuoteMngquoteBuyPrsnlinfo: QuoteMngquoteBuyPrsnlinfoComponent;
  @ViewChild(QuoteMngquoteBuyContinfoComponent)
  childQuoteMngquoteBuyContinfo: QuoteMngquoteBuyContinfoComponent;
  @ViewChild(QuoteMngquoteBuyMedicdtlsComponent)
  childQuoteMngquoteBuyMedicdtls: QuoteMngquoteBuyMedicdtlsComponent;
  @ViewChild(QuoteMngquoteBuyBenfdtlsComponent)
  childQuoteMngquoteBuyBenfdtls: QuoteMngquoteBuyBenfdtlsComponent;
  @ViewChild(QuoteMngquoteBuySummaryComponent)
  childQuoteMngquoteBuySummary: QuoteMngquoteBuySummaryComponent;
  @ViewChild(QuoteMngquoteBuyPaysummaryLifeComponent)
  childQuoteMngquoteBuyPaysummaryLife: QuoteMngquoteBuyPaysummaryLifeComponent;
  selectedIndex = 0;
  agentinfo = false;
  checkaccpt = false;

  customerResp: CustomerResp;
  customerDS: CustomerDS;

  quoteManagerSteperForms: FormGroup;

  agentDtls: RepresentativeAgentDto = {
    id: 0,
    codedp: "",
    nameagent: "",
    phone: "",
    email: "",
    typeAgent: "",
    active: false,
    nomPS: "",
    codeAgency: "",
  };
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
  benificiaryvalidation = "";
  selectbeneficiary = true;
  cancervalue = false;
  cancerheartvalue = false;
  date: Date;
  viewLifeQuoteResp: ViewLifeQuoteResp;
  agentDetails: UserModule;

  constructor(
    private fb: FormBuilder,
    private messageService: MessageService,
    private userService: UserService,
  ) {
    this.handleQuoteEtudeForms();
  }

  ngOnInit() {
    this.agentDetails = this.userService.getUserInfos();
    if (localStorage.getItem("QUOTE_DETAILS") !== null) {
      this.viewLifeQuoteResp = JSON.parse(
        localStorage.getItem("QUOTE_DETAILS") as string,
      );
    }
  }

  showTopCenter(severity = "success", summary: string, detail: string) {
    this.messageService.add({
      key: "tc",
      severity: severity,
      summary: summary,
      detail: detail,
      life: 3000,
    });
  }

  stepperIndexChange(event: number) {
    setTimeout(() => {
      this.myStepper.selectedIndex = event;
    }, 1);
  }

  Checkaccept(event: boolean) {
    this.checkaccpt = event;
  }

  CancerValueChange(event: boolean) {
    this.cancervalue = event;
  }

  CancerHeartValueChange(event: boolean) {
    this.cancerheartvalue = event;
  }

  BeneficiaryValidation(event: Event) {
    const { target } = event;
    this.benificiaryvalidation = (target as HTMLButtonElement).value;
  }

  SelectBeneficiary(event: boolean) {
    this.selectbeneficiary = event;
  }

  agentInfoValidity(data: boolean) {
    this.agentinfo = data;
  }
  btnAgentInfo() {
    if (this.childQuoteMngquoteBuyAgentinfo) {
      this.childQuoteMngquoteBuyAgentinfo.fnAgentInfo();
    }
  }
  handlePersonelInfo() {
    if (this.childQuoteMngquoteBuyPrsnlinfo) {
      this.childQuoteMngquoteBuyPrsnlinfo.onSubmitPersonelInfo();
    }
  }

  handleContratInfo() {
    if (this.childQuoteMngquoteBuyContinfo) {
      this.childQuoteMngquoteBuyContinfo.onSubmitContratInfo();
    }
  }
  handleHealthDetails() {
    if (this.childQuoteMngquoteBuyMedicdtls) {
      this.childQuoteMngquoteBuyMedicdtls.onSubmitHealthDetails();
    }
  }
  handleBeneficiary() {
    if (this.childQuoteMngquoteBuyBenfdtls) {
      this.childQuoteMngquoteBuyBenfdtls.onSubmitBeneficiary();
    }
    this.childQuoteMngquoteBuySummary.onsteppernext();
  }
  handleSumary() {
    if (this.childQuoteMngquoteBuySummary) {
      this.childQuoteMngquoteBuySummary.onSubmitSumary();
    }
  }

  async handleSave() {
    if (this.childQuoteMngquoteBuyPaysummaryLife) {
      this.childQuoteMngquoteBuyPaysummaryLife.handlePaymentSubmited();
    }
  }

  handleConclude() {
    if (this.childQuoteMngquoteBuySummary) {
      this.childQuoteMngquoteBuySummary.onSubmitConclude();
    }
  }

  handleSumaryInitialValue() {
    const {
      agentInfoForms,
      personalInfoForms,
      contractInfoForms,
      healthDetailsForms,
      beneficiaryInfoForms,
    } = this.quoteManagerSteperForms.value;

    this.quoteManagerSteperForms.get("buySummaryForms")?.patchValue({
      agentFormControl: agentInfoForms?.agentcode ?? "",
      titleFormControl: personalInfoForms.title || "",
      firstnameFormControl: personalInfoForms.firstname,
      lastnameFormControl: personalInfoForms.lastname,
      genderFormControl: personalInfoForms.gender || "",
      iddocFormControl: personalInfoForms.iddoc || "",
      docnoFormControl: personalInfoForms.docno || "",
      uploaddocFormControl: personalInfoForms.uploaddoc.name || "",
      paymntfreqFormControl: contractInfoForms.paymentfreq || "",
      amountFormControl: contractInfoForms.payableamt || "",
      heightFormControl: healthDetailsForms.numHeight || "",
      weightFormControl: healthDetailsForms.numWeight || "",
      BPFormControl: healthDetailsForms.numBP || "",
      ddnCancer: healthDetailsForms.ddnCancer || "",
      ddnHeartDisease: healthDetailsForms.ddnHeartDisease || "",
      ddnCommonDisease: healthDetailsForms.commondisease || "",
      ddnPulmonaryDisease: healthDetailsForms.pulmonarydisease || "",
      ddnHiv: healthDetailsForms.ddnHiv || "",
      benfFormControl: beneficiaryInfoForms.beneficiary || "",
      signatureField: [],
      sign: "",
    });
  }

  handleInitialPaySummaryForms() {
    const { contractInfoForms } = this.quoteManagerSteperForms.value;
    const payableamt = Number(contractInfoForms.payableamt);
    const totalMont = payableamt + PaymentFees.MEMBERSHIP_FEES;

    this.quoteManagerSteperForms.get("paySummaryForms")?.patchValue({
      amt: contractInfoForms.payableamt,
      memfee: PaymentFees.MEMBERSHIP_FEES,
      totamt: totalMont.toString(),
      paymntFormControl: this.date,
      offername: this.viewLifeQuoteResp?.lifeQuoteCalcObj?.product ?? "",
      operatorfee: 0,
      agencycode: this.agentDetails.codedp,
    });
  }

  handleQuoteEtudeForms() {
    this.quoteManagerSteperForms = this.fb.group({
      agentInfoForms: this.fb.group({
        agentcode: ["", Validators.required],
      }),

      personalInfoForms: this.fb.group({
        title: ["", Validators.required],
        lastname: ["", Validators.required],
        firstname: ["", Validators.required],
        gender: ["", Validators.required],
        iddoc: ["", Validators.required],
        docno: ["", Validators.required],
        iddocumentNameRecto: ["", Validators.required],
        iddocumentNameVerso: ["", Validators.required],
      }),

      contractInfoForms: this.fb.group({
        paymentfreq: ["", Validators.required],
        payableamt: [""],
      }),

      healthDetailsForms: this.fb.group({
        numHeight: ["", Validators.required],
        numWeight: ["", Validators.required],
        numBP: ["", Validators.required],
        ddnCancer: ["", Validators.required],
        ddnHeartDisease: ["", Validators.required],
        ddnHiv: ["", Validators.required],
        ddnSelectHeartDisease: [""],
        ddnCommonDisease: [""],
        commondisease: [""],
        ddnPulmonryDisease: [""],
        pulmonarydisease: [""],
      }),

      beneficiaryInfoForms: this.fb.group({
        beneficiary: ["", Validators.required],
      }),

      buySummaryForms: this.fb.group({
        agentFormControl: [""],
        titleFormControl: [""],
        firstnameFormControl: [],
        lastnameFormControl: [""],
        genderFormControl: [""],
        iddocFormControl: [""],
        docnoFormControl: [""],
        uploaddocFormControl: [""],
        paymntfreqFormControl: [""],
        amountFormControl: [""],
        heightFormControl: [""],
        weightFormControl: [""],
        BPFormControl: [""],
        ddnCancer: [""],
        ddnHeartDisease: [""],
        ddnCommonDisease: [""],
        ddnPulmonaryDisease: [""],
        ddnHiv: [""],
        benfFormControl: [""],
        accptFormControl: [""],
        signatureField: [null],
        sign: [""],
      }),

      paySummaryForms: this.fb.group({
        offername: ["", Validators.required],
        amt: ["", Validators.required],
        memfee: ["", Validators.required],
        totamt: ["", Validators.required],
        agencycode: ["", Validators.required],
        reeciptid: ["", Validators.required],
        paymnt: [""],
        paymentmethod: [""],
        phoneNo: [""],
        operatorfee: [""],
      }),
    });
  }

  ngOnDestroy() {
    sessionStorage.removeItem("arbenificiarylife");
    sessionStorage.removeItem("buysolidas");
    sessionStorage.removeItem("setornot");
    sessionStorage.removeItem("percentMax");
  }
}
