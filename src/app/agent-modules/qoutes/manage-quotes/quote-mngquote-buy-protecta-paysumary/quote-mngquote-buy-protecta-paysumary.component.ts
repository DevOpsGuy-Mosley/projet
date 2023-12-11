import { CurrencyPipe, DatePipe } from "@angular/common";
import { Component, Input, OnInit, TrackByFunction } from "@angular/core";
import { FormGroup } from "@angular/forms";
import { DateAdapter } from "@angular/material/core";
import { MatDialog } from "@angular/material/dialog";
import { QuoteMngquoteBuySuccessmsgComponent } from "../quote-mngquote-buy-successmsg/quote-mngquote-buy-successmsg.component";
import { DlgCommonPaymentComponent } from "&app/agent-modules/dlg-common-payment/dlg-common-payment.component";
import {
  CustomerReq,
  CustomerResp,
} from "&app/agent-modules/models/CustomerDS";
import {
  ViewLifeQuotesReq,
  ViewprotectaQuoteResp,
  QuoteDetailsResp,
} from "&app/agent-modules/models/QuotesDS";
import { Errors } from "&app/agent-modules/models/commonDS";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import {
  GetSycapaycontentReq,
  SycapayHtmlDetealis,
  GetSycapaycontentResp,
  Files,
  Payment,
  LifeSubscriptionRequest,
  BuypolicyDocuments,
  GetPolicyContractnoLifeReq,
  GetPolicyContractNoResp,
} from "&app/agent-modules/models/subscriptionDS";
import { UserModule } from "&app/@shares";
import { UserService } from "&app/@core/services/user-service";

@Component({
  selector: "app-quote-mngquote-buy-protecta-paysumary",
  templateUrl: "./quote-mngquote-buy-protecta-paysumary.component.html",
  styleUrls: ["./quote-mngquote-buy-protecta-paysumary.component.scss"],
  providers: [DatePipe],
})
export class QuoteMngquoteBuyProtectaPaysumaryComponent implements OnInit {
  minDate: Date;
  hideRequired = "true";

  MembershipFees = 0;
  TotalAmount = 0;
  totalamount: number;
  totalamt: string;
  numTotalAmount: number;

  productcode: string;
  productcodeTonumber: number;
  date: Date;
  customerReq: CustomerReq = {
    customerId: 0,
  };
  customerResp: CustomerResp;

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

  // policyContractnoApaData ={
  //   customerEmail: "",
  //   productCode: "",
  //   subscriptionProductType: 0,
  //   buypolicyDocuments: BuypolicyDocuments;
  //   inputAPA: InputApa;
  //   quoteid: 'string;'
  // }

  getSycapaycontentReq: GetSycapaycontentReq;
  errors: Errors = {
    errorrCode: "",
    actualError: "",
    errorrTitle: "",
    errorrMessage: "",
  };
  sycapayHtmlDetealis: SycapayHtmlDetealis = {
    url: "",
    amount: "",
    token: "",
    sucessurl: "",
    failureurl: "",
    telephonno: "",
    lastname: "",
    firstname: "",
    numcommande: "",
    marchandid: "",
    email: "",
  };

  getSycapaycontentResp: GetSycapaycontentResp = {
    token: "",
    apiStatus: false,
    apiErrorDtls: this.errors,
    htmlDetealis: this.sycapayHtmlDetealis,
  };
  viewLifeQuotesReq: ViewLifeQuotesReq = {
    quoteid: "",
    customerid: "",
    customerEmail: "",
    agentcode: "",
  };
  viewprotectaQuoteResp: ViewprotectaQuoteResp;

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
    bankCode: "CI001",
    bankBranchCode: "10001",
    accountNumber: "01234567891234",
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

  agentDetails: UserModule;

  getPolicyContractnoLifeReq: GetPolicyContractnoLifeReq = {
    customerEmail: "",
    productCode: "",
    buypolicyDocuments: this.buypolicyDocuments,
    subscriptionProductType: 0,
    lifeSubscriptionRequest: this.lifeSubscriptionRequest,
    quoteid: "",
  };
  getPolicyContractNoResp: GetPolicyContractNoResp;
  quoteDetailsResp: QuoteDetailsResp;

  @Input() quoteManagerSteperForms: FormGroup;

  paymentmethods = [
    // { value: 'MP001', label: 'MOBILE MONEY' },
    // { value: 'VISA', label: 'VISA' },
    // { value: 'Master', label: 'MASTER' },
    { value: "MP003", label: "CHEQUE" },
    { value: "MP004", label: "ESPECE" },
    // { value: 'MP005', label: 'TPE' },
    // { value: 'MP005', label: 'bank_transfer' },
  ];

  constructor(
    private dialog: MatDialog,
    private quoteBuyService: QuoteBuyServiceService,
    private quoteservice: QuoteServiceService,
    private datepipe: DatePipe,
    private currencypipe: CurrencyPipe,
    private dateAdapter: DateAdapter<Date>,
    private customerservice: CustomerServiceService,
    private userService: UserService
  ) {
    this.dateAdapter.setLocale("en-GB");
  }

  ngOnInit() {
    this.productcodeTonumber = Number(this.productcode);
    this.agentDetails = this.userService.getUserInfos();
    this.date = new Date();
    this.quoteManagerSteperForms.get("paySummaryForms")?.patchValue({
      datePaymnt: this.datepipe.transform(this.date, "yyyy-MM-dd") || "",
    });

    this.viewprotectaQuoteResp =
      this.quoteservice.getProtectaQuoteDetails() as ViewprotectaQuoteResp;
    this.productcode = sessionStorage.getItem("prodtcode") || "";
    this.quoteDetailsResp =
      this.quoteservice.getQuoteDetails() as QuoteDetailsResp;
  }

  paymentMethodeTrackBy: TrackByFunction<{ value: string; label: string }> = (
    _,
    payementMethod
  ) => payementMethod.value;

  async handleSubmit() {
    this.handlePaySumaryUpdate();
    const customrId = sessionStorage.getItem("custmrid") || "";
    const quoteid = sessionStorage.getItem("quotid") || "";
    this.customerReq.customerId = Number(customrId);
    this.viewLifeQuotesReq.customerEmail = "";
    this.viewLifeQuotesReq.customerid = customrId.toString();
    this.viewLifeQuotesReq.quoteid = quoteid.toString();
    this.productcode = sessionStorage.getItem("prodtcode") || "";

    (await this.customerservice.getCustomerDetails(this.customerReq)).subscribe(
      async (data: CustomerResp) => {
        this.customerResp = data;
        if (this.customerResp.apistatus) {
          (
            await this.quoteservice.viewProtectaQuotes(this.viewLifeQuotesReq)
          ).subscribe(async (data) => {
            this.viewprotectaQuoteResp = data;
            if (this.viewprotectaQuoteResp.apistatus) {
              this.getPolicyContractnoLifeReq = JSON.parse(
                this.quoteBuyService.g_fnGetprotectabuyreq()
              );

              this.getPolicyContractnoLifeReq.subscriptionProductType = 0;

              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.payment.amount =
                this.totalamount;

              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.payment.paymentID =
                this.quoteManagerSteperForms.value.txtReciptId;

              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.payment.status =
                "SUCCESS";

              this.getPolicyContractnoLifeReq.customerEmail =
                this.customerResp?.customerdetails.emailId;

              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.subscriberEmail =
                this.customerResp?.customerdetails.emailId;

              this.getPolicyContractnoLifeReq.productCode =
                sessionStorage.getItem("prodtcode") || "";

              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.planCode =
                Number(this.viewprotectaQuoteResp.plancode);

              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.bankCode =
                "CI001";

              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.bankBranchCode =
                "10001";

              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.accountNumber =
                "01234567891234";

              this.getPolicyContractnoLifeReq.quoteid =
                sessionStorage.getItem("quotid") || "";

              const payDate: Date =
                this.quoteManagerSteperForms.value.datePaymnt;

              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.payment.date =
                this.datepipe.transform(payDate, "yyyy-MM-dd") || "";

              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.guaranteedCapital =
                Number(sessionStorage.getItem("guarancaptl") || "");

              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.durationOfContribution = 12;

              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.retirementAge =
                this.viewprotectaQuoteResp.protectaCalcObjresp.lifeQuoteProtectaQouteCalcsobj.age_ret;

              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.annualDeathPremium =
                this.viewprotectaQuoteResp.protectaCalcObjresp.lifeQuoteProtectaQouteCalcsobj.prime_annuelle;

              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.monthlyContribution =
                this.viewprotectaQuoteResp.protectaCalcObjresp.lifeQuoteProtectaQouteCalcsobj.duree_en_annee;

              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.periodicity =
                "YEARLY";

              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.payment.amount =
                this.numTotalAmount;

              this.quoteBuyService.g_fnSetprotectabuyreq(
                JSON.stringify(this.getPolicyContractnoLifeReq)
              );

              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.payment.channelCode =
                this.quoteManagerSteperForms.value.ddnPaymentMethod;

              if (
                this.quoteManagerSteperForms.value.ddnPaymentMethod ===
                  "MP001" ||
                this.quoteManagerSteperForms.value.ddnPaymentMethod ===
                  "Master" ||
                this.quoteManagerSteperForms.value.ddnPaymentMethod === "VISA"
              ) {
                this.getSycapaycontentReq.amount = this.totalamount;
                this.getSycapaycontentReq.customerEmail =
                  this.customerResp?.customerdetails.emailId;
                this.getSycapaycontentReq.mobileNo =
                  this.quoteManagerSteperForms.value.phnPhoneNo;

                if (
                  this.quoteManagerSteperForms.value.ddnPaymentMethod ===
                  "MP001"
                ) {
                  this.getSycapaycontentReq.paymentMethodType = 0;
                } else if (
                  this.quoteManagerSteperForms.value.ddnPaymentMethod === "VISA"
                ) {
                  this.getSycapaycontentReq.paymentMethodType = 2;
                  this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.payment.channelCode =
                    "MP002";
                } else {
                  this.getSycapaycontentReq.paymentMethodType = 3;
                  this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.payment.channelCode =
                    "MP002";
                }
                this.getSycapaycontentReq.subscriptionProductType = 0;
                this.getSycapaycontentReq.productCode = this.productcode;

                // this.getSycapaycontentReq.serializeContents =
                //   this.getPolicyContractnoLifeReq as GetPolicyContractnoLifeReq;

                this.quoteBuyService.setSycapaycontentReqValue(
                  this.getSycapaycontentReq
                );

                (
                  await this.quoteBuyService.GetSycapaycontent(
                    this.getSycapaycontentReq
                  )
                ).subscribe(async (data) => {
                  this.getSycapaycontentResp = data;
                  if (this.getSycapaycontentResp.apiStatus) {
                    this.quoteBuyService.setSycapaycontentRespValue(
                      this.getSycapaycontentResp
                    );
                    this.dialog.open(DlgCommonPaymentComponent, {
                      height: "60%",
                      width: "60%",
                    });
                  }
                });
              } else {
                (
                  await this.quoteBuyService.BuyLife(
                    this.getPolicyContractnoLifeReq
                  )
                ).subscribe(async (data) => {
                  this.getPolicyContractNoResp = data;
                  if (this.getPolicyContractNoResp.apiStatus) {
                    this.dialog.open(QuoteMngquoteBuySuccessmsgComponent);
                    sessionStorage.setItem(
                      "policynum",
                      this.getPolicyContractNoResp.contractNumber
                    );
                  }
                });
              }
            }
          });
        }
      }
    );
  }

  handlePaySumaryUpdate() {
    const { contractInfoForms } = this.quoteManagerSteperForms.value;
    let pdtname = "";
    if (this.productcodeTonumber === 11) {
      pdtname = "AZ Assur Protecta";
    }

    this.numTotalAmount = contractInfoForms.numAnualPremium + 5000;

    this.totalamt = this.currencypipe.transform(
      this.numTotalAmount?.toString().replace(/\D/g, "").replace(/^ +/, ""),
      "CAD",
      "",
      "1.0-0",
      "fr"
    ) as string;
    this.quoteManagerSteperForms.get("paySummaryForms")?.patchValue({
      numTotalAmount: this.totalamt,
      txtProductName: pdtname,
      numMembershipFee: "5 000",
      numOperatorFee: 0,
      txtAgencyCode: this.agentDetails.codedp,
      numAmount: this.currencypipe.transform(
        contractInfoForms.numAnualPremium
          .toString()
          .replace(/\D/g, "")
          .replace(/^ +/, ""),
        "CAD",
        "",
        "1.0-0",
        "fr"
      ),
    });
  }
}
