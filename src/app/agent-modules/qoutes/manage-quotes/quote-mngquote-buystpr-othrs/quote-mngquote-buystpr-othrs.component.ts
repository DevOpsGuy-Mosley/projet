import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { MatStepper } from "@angular/material/stepper";
import { MessageService } from "primeng/api";
import { QuoteMngquoteBuyAgentinfoComponent } from "../quote-mngquote-buy-agentinfo/quote-mngquote-buy-agentinfo.component";
import { QuoteMngquoteBuyBenfdtlsComponent } from "../quote-mngquote-buy-benfdtls/quote-mngquote-buy-benfdtls.component";
import { QuoteMngquoteBuyContinfoComponent } from "../quote-mngquote-buy-continfo/quote-mngquote-buy-continfo.component";
import { QuoteMngquoteBuyPaysummaryLifeComponent } from "../quote-mngquote-buy-paysummary-life/quote-mngquote-buy-paysummary-life.component";
import { QuoteMngquoteBuyPrsnlinfoComponent } from "../quote-mngquote-buy-prsnlinfo/quote-mngquote-buy-prsnlinfo.component";
import { QuoteMngquoteBuySummaryOthrsComponent } from "../quote-mngquote-buy-summary-othrs/quote-mngquote-buy-summary-othrs.component";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { PaymentFees } from "&app/agent-modules/models/subscriptionDS";
import { UserService } from "&app/@core/services/user-service";
import { UserModule } from "&app/@shares";
import {
  ViewLifeQuoteResp,
  ViewLifeQuotesReq,
} from "&app/agent-modules/models/QuotesDS";
import {
  CustomerDS,
  CustomerReq,
  CustomerResp,
} from "&app/agent-modules/models";
import { Subject, take, takeUntil } from "rxjs";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import { ActivatedRoute } from "@angular/router";

@Component({
  selector: "app-quote-mngquote-buystpr-othrs",
  templateUrl: "./quote-mngquote-buystpr-othrs.component.html",
  styleUrls: ["./quote-mngquote-buystpr-othrs.component.scss"],
  providers: [MessageService],
})
export class QuoteMngquoteBuystprOthrsComponent implements OnInit, OnDestroy {
  private unsubscribe: Subject<unknown> = new Subject<unknown>();

  @ViewChild("stepper") myStepper: MatStepper;
  @ViewChild(QuoteMngquoteBuyAgentinfoComponent)
  childQuoteMngquoteBuyAgentinfo: QuoteMngquoteBuyAgentinfoComponent;
  @ViewChild(QuoteMngquoteBuyPrsnlinfoComponent)
  childQuoteMngquoteBuyPrsnlinfo: QuoteMngquoteBuyPrsnlinfoComponent;
  @ViewChild(QuoteMngquoteBuyContinfoComponent)
  childQuoteMngquoteBuyContinfo: QuoteMngquoteBuyContinfoComponent;
  @ViewChild(QuoteMngquoteBuyBenfdtlsComponent)
  childQuoteMngquoteBuyBenfdtls: QuoteMngquoteBuyBenfdtlsComponent;
  @ViewChild(QuoteMngquoteBuySummaryOthrsComponent)
  childQuoteMngquoteBuySummaryOthrs: QuoteMngquoteBuySummaryOthrsComponent;
  @ViewChild(QuoteMngquoteBuyPaysummaryLifeComponent)
  childQuoteMngquoteBuyPaysummaryLife: QuoteMngquoteBuyPaysummaryLifeComponent;

  selectedIndex = 0;
  agentinfo = false;
  checkaccpt = false;
  benificiaryvalidation = "";
  selectbeneficiary = true;
  quoteManagerSteperForms: FormGroup;
  date: Date;
  agentDetails: UserModule;
  viewLifeQuoteResp: ViewLifeQuoteResp;

  quoteSelectedId = "";
  customerId = "";
  customerReq: CustomerReq = { customerId: 0 };
  customerdetails: CustomerDS;
  customerResp: CustomerResp;

  constructor(
    private messageService: MessageService,
    private fb: FormBuilder,
    private userService: UserService,
    private route: ActivatedRoute,
    private customerservice: CustomerServiceService,
    private quoteservice: QuoteServiceService,
  ) {
    this.handleQuoteEtudeForms();
  }
  ngOnInit() {
    this.date = new Date();
    this.agentDetails = this.userService.getUserInfos();
    this.getQueryParams();
    this.getCustomerDetail();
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
      .subscribe(async (data) => (this.viewLifeQuoteResp = data));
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

  handleBeneficiary() {
    if (this.childQuoteMngquoteBuyBenfdtls) {
      this.childQuoteMngquoteBuyBenfdtls.onSubmitBeneficiary();
    }
  }
  handleSumary() {
    if (this.childQuoteMngquoteBuySummaryOthrs) {
      this.childQuoteMngquoteBuySummaryOthrs.onSubmitSumary();
    }
  }

  async handleSave() {
    if (this.childQuoteMngquoteBuyPaysummaryLife) {
      this.childQuoteMngquoteBuyPaysummaryLife.handlePaymentSubmited();
    }
  }

  handleInitialSumaryForms() {
    const {
      agentInfoForms,
      personalInfoForms,
      contractInfoForms,
      beneficiaryInfoForms,
    } = this.quoteManagerSteperForms.value;

    this.quoteManagerSteperForms?.get("buySummaryForms")?.patchValue({
      agentFormControl: agentInfoForms.agentcode,
      titleFormControl: personalInfoForms.title || "",
      firstnameFormControl: personalInfoForms.firstname,
      lastnameFormControl: personalInfoForms.lastname,
      genderFormControl: personalInfoForms.gender || "",
      iddocFormControl: personalInfoForms.iddoc || "",
      docnoFormControl: personalInfoForms.docno || "",
      uploadVersoDocFormControl:
        personalInfoForms.iddocumentNameVerso.name || "",
      uploadRectoDocFormControl:
        personalInfoForms.iddocumentNameRecto.name || "",
      paymntfreqFormControl: contractInfoForms?.paymentfreq || "",
      amountFormControl: contractInfoForms.payableamt || "",
      benfFormControl: beneficiaryInfoForms.beneficiary || "",
    });
  }

  handleInitialPaySummaryForms() {
    const { contractInfoForms } = this.quoteManagerSteperForms.value;
    console.log("contractInfoForms.payableamt", contractInfoForms.payableamt);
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
        title: [0, Validators.required],
        lastname: ["", Validators.required],
        firstname: ["", Validators.required],
        gender: ["", Validators.required],
        iddoc: ["", Validators.required],
        docno: ["", Validators.required],
        iddocumentNameRecto: ["", Validators.required],
        iddocumentNameVerso: ["", Validators.required],
      }),

      contractInfoForms: this.fb.group({
        paymentfreq: [0, Validators.required],
        payableamt: [""],
      }),

      beneficiaryInfoForms: this.fb.group({
        beneficiary: ["", Validators.required],
      }),

      buySummaryForms: this.fb.group({
        agentFormControl: [""],
        titleFormControl: [0],
        firstnameFormControl: [""],
        lastnameFormControl: [""],
        genderFormControl: [""],
        iddocFormControl: [""],
        docnoFormControl: [""],
        uploadVersoDocFormControl: [""],
        uploadRectoDocFormControl: [""],
        paymntfreqFormControl: [""],
        amountFormControl: [""],
        benfFormControl: [""],
        accptFormControl: ["", Validators.pattern],
        signatureField: [""],
        sign: [""],
      }),

      paySummaryForms: this.fb.group({
        offername: [""],
        amt: ["", Validators.required],
        memfee: ["", Validators.required],
        totamt: ["", Validators.required],
        agencycode: ["", Validators.required],
        reeciptid: ["", Validators.required],
        paymnt: ["", Validators.required],
        paymentmethod: ["", Validators.required],
        phoneNo: ["", Validators.required],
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
