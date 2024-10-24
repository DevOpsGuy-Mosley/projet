import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { MatStepper } from "@angular/material/stepper";
import { MessageService } from "primeng/api";
import { RepresentativeAgentDto } from "&app/@core/auth/Model/authModelDS";
import { QuoteMngquoteBuyAgentinfoComponent } from "../quote-mngquote-buy-agentinfo/quote-mngquote-buy-agentinfo.component";
import { QuoteMngquoteBuyBenfdtlsComponent } from "../quote-mngquote-buy-benfdtls/quote-mngquote-buy-benfdtls.component";
import { QuoteMngquoteBuyContinfoComponent } from "../quote-mngquote-buy-continfo/quote-mngquote-buy-continfo.component";
import { QuoteMngquoteBuyMedicdtlsComponent } from "../quote-mngquote-buy-medicdtls/quote-mngquote-buy-medicdtls.component";
import { QuoteMngquoteBuyPaysummaryLifeComponent } from "../quote-mngquote-buy-paysummary-life/quote-mngquote-buy-paysummary-life.component";
import { QuoteMngquoteBuyPrsnlinfoComponent } from "../quote-mngquote-buy-prsnlinfo/quote-mngquote-buy-prsnlinfo.component";
import { QuoteMngquoteBuySummaryComponent } from "../quote-mngquote-buy-summary/quote-mngquote-buy-summary.component";
import {
  CustomerResp,
  CustomerDS,
  CustomerReq,
} from "&app/agent-modules/models/CustomerDS";
import {
  Payment,
  LifeSubscriptionDTO,
  Files,
  BuypolicyDocuments,
  GetPolicyContractnoLifeReq,
  PaymentFees,
} from "&app/agent-modules/models/subscriptionDS";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import {
  ViewLifeQuoteResp,
  ViewLifeQuotesReq,
} from "&app/agent-modules/models";
import { UserService } from "&app/@core/services/user-service";
import { UserModule } from "&app/@shares";
import { ActivatedRoute } from "@angular/router";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import { Subject, take, takeUntil } from "rxjs";
import { FormateNumbeService } from "&app/@core/services/formte-number.service";
import { formatMount } from "&app/@core/utils/formatMount";
import { TranslationService } from "&app/@core/utils";
import { DialogService } from "&app/@shares/services/dialog/dialog.service";
import { DlgCommonPaymentComponent } from "&app/agent-modules/agent-mandataire/payments/dlg-common-payment/dlg-common-payment.component";

@Component({
  selector: "app-quote-mngquote-buystpr",
  templateUrl: "./quote-mngquote-buystpr.component.html",
  styleUrls: ["./quote-mngquote-buystpr.component.scss"],
  providers: [MessageService],
})
export class QuoteMngquoteBuystprComponent implements OnInit, OnDestroy {
  private unsubscribe: Subject<unknown> = new Subject<unknown>();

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
  customerdetails: CustomerDS;
  customerDS: CustomerDS;
  viewLifeQuoteResp: ViewLifeQuoteResp;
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
  lifeSubscriptionRequest: LifeSubscriptionDTO = {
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
  agentDetails: UserModule;
  quoteSelectedId = "";
  customerId = "";
  customerReq: CustomerReq = { customerId: 0 };
  viewLifeQuotesReq: ViewLifeQuotesReq = {
    quoteid: "",
    customerid: "",
    customerEmail: "",
    agentcode: "",
  };

  constructor(
    private fb: FormBuilder,
    private messageService: MessageService,
    private userService: UserService,
    private route: ActivatedRoute,
    private customerservice: CustomerServiceService,
    private quoteservice: QuoteServiceService,
    private formateNumbeService: FormateNumbeService,
    private translationService: TranslationService,
    private _dialogService: DialogService,
  ) {}

  ngOnInit() {
    this.agentDetails = this.userService.getUserInfos();
    this.getQueryParams();
    this.getCustomerDetail();
    this.handleQuoteEtudeForms();

    this._dialogService.showDialog(DlgCommonPaymentComponent);
  }

  getQueryParams() {
    this.quoteSelectedId = this.route.snapshot.paramMap.get("quoteId") ?? "";

    this.route.queryParams.subscribe((params) => {
      this.customerId = params.customerId;
      this.customerReq.customerId = Number(this.customerId);
    });
  }

  getCustomerDetail() {
    this.customerservice
      .getCustomerDetails(this.customerReq)
      .pipe(take(1), takeUntil(this.unsubscribe))
      .subscribe((data: CustomerResp) => {
        if (data.apistatus) {
          this.customerResp = data;
          this.customerdetails = this.customerResp.customerdetails;

          const lifeQuoteReq = {
            customerEmail: this.customerdetails.emailId,
            customerid: this.customerId,
            quoteid: this.quoteSelectedId,
          };
          this.lifeQuotesView(lifeQuoteReq);
        }
      });
  }

  lifeQuotesView(lifeQuoteReq: ViewLifeQuotesReq) {
    this.quoteservice
      .LifeQuotesView(lifeQuoteReq)
      .pipe(take(1), takeUntil(this.unsubscribe))
      .subscribe((data) => {
        this.viewLifeQuoteResp = data;
      });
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
      iddocumentNameRecto: personalInfoForms.iddocumentNameRecto.name || "",
      iddocumentNameVerso: personalInfoForms.iddocumentNameVerso.name || "",
      paymntfreqFormControl: contractInfoForms.paymentfreq || "",
      amountFormControl:
        this.formateNumbeService.handleFormateCurrentNumber(
          contractInfoForms.payableamt,
        ) || "",
      heightFormControl: healthDetailsForms.numHeight || "",
      weightFormControl: healthDetailsForms.numWeight || "",
      BPFormControl: healthDetailsForms.numBP || "",
      ddnCancer:
        this.translationService.translateYesOrNo(
          healthDetailsForms.ddnCancer,
        ) || "",
      ddnHeartDisease:
        this.translationService.translateYesOrNo(
          healthDetailsForms.ddnHeartDisease,
        ) || "",
      ddnCommonDisease:
        this.translationService.translateYesOrNo(
          healthDetailsForms.commondisease,
        ) || "",
      ddnSelectHeartDisease: this.translationService.translateYesOrNo(
        healthDetailsForms.ddnSelectHeartDisease,
      ),
      ddnPulmonaryDisease:
        this.translationService.translateYesOrNo(
          healthDetailsForms.pulmonarydisease,
        ) || "",
      ddnHiv:
        this.translationService.translateYesOrNo(healthDetailsForms.ddnHiv) ||
        "",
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
      amt: formatMount(contractInfoForms.payableamt),
      memfee: formatMount(PaymentFees.MEMBERSHIP_FEES),
      totamt: formatMount(totalMont),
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
        arhealthresp: [[]],
      }),

      beneficiaryInfoForms: this.fb.group({
        beneficiary: ["LEGAL", Validators.required],
        beneficiariesData: [[]],
      }),

      buySummaryForms: this.fb.group({
        agentFormControl: [""],
        titleFormControl: [""],
        firstnameFormControl: [],
        lastnameFormControl: [""],
        genderFormControl: [""],
        iddocFormControl: [""],
        docnoFormControl: [""],
        iddocumentNameVerso: [""],
        iddocumentNameRecto: [""],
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
        sign: [""],
      }),

      paySummaryForms: this.fb.group({
        offername: ["", Validators.required],
        amt: ["", Validators.required],
        memfee: ["", Validators.required],
        totamt: ["", Validators.required],
        agencycode: ["", Validators.required],
        reeciptid: [""],
        paymnt: [""],
        paymentmethod: ["MP001"],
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
