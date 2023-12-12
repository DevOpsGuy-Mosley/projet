import { CurrencyPipe } from "@angular/common";
import { Component, Input, OnInit, TrackByFunction } from "@angular/core";
import { FormGroup } from "@angular/forms";
import { DateAdapter } from "@angular/material/core";
import { MatDialog } from "@angular/material/dialog";
import { MessageService } from "primeng/api";
import { QuoteMngquoteBuySuccessmsgComponent } from "../quote-mngquote-buy-successmsg/quote-mngquote-buy-successmsg.component";
import { DlgCommonPaymentComponent } from "&app/agent-modules/dlg-common-payment/dlg-common-payment.component";
import {
  CustomerReq,
  CustomerResp,
  CustomerDS,
} from "&app/agent-modules/models/CustomerDS";
import {
  ViewLifeQuotesReq,
  ViewLifeQuoteResp,
  ViewprotectaQuoteResp,
  ViewapaQuoteResp,
} from "&app/agent-modules/models/QuotesDS";
import { Beneficiary, Errors } from "&app/agent-modules/models/commonDS";
import {
  BuypolicyDocuments,
  ApaUnderwriter,
  Payment,
  InputApa,
  GetPolicyContractnoApaReq,
  CheckAgencyPolicyResp,
  GetPolicyContractNoResp,
  GetSycapaycontentReq,
  SubscriptionProductType,
  SycapayHtmlDetealis,
  GetSycapaycontentResp,
  SycapaycontentData,
  PolicyContractnoApaData,
} from "&app/agent-modules/models/subscriptionDS";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import { UserModule } from "&app/@shares";
import { UserService } from "&app/@core/services/user-service";
import { DatePipeTransformService } from "&app/@core/services/datePipe-transform-service";

@Component({
  selector: "app-quote-mngquote-buy-paysummary",
  templateUrl: "./quote-mngquote-buy-paysummary.component.html",
  styleUrls: ["./quote-mngquote-buy-paysummary.component.scss"],
  providers: [MessageService],
})
export class QuoteMngquoteBuyPaysummaryComponent implements OnInit {
  @Input() quoteApaSteperForms: FormGroup;

  minDate: Date;
  hideRequired = "true";
  customerReq: CustomerReq = {
    customerId: 0,
  };
  buypolicyDocuments: BuypolicyDocuments = {
    files: [],
    sign: "",
  };
  customerResp: CustomerResp;
  customerDS: CustomerDS;
  apaUnderwriter: ApaUnderwriter = {
    categorySP: "",
    classSP: "",
    deathCapital: 0,
    disabilityCapital: 0,
    medicalFees: 0,
    deathPremium: 0,
    permanentDisabilityPremium: 0,
    medicalExpensesPremium: 0,
    annualPremium: 0,
    accessoryCompany: 0,
    tax: 0,
    premiumPaid: 0,
    effectiveDate: "",
    endDate: "",
    cotationNumber: "",
    ageSouscripteur: "",
  };
  payment: Payment = {
    paymentID: "",
    amount: 0,
    date: "",
    status: "",
    channelCode: "",
  };
  artblBenificiary: Beneficiary[] = [];
  inputApa: InputApa = {
    email: "",
    payment: this.payment,
    apaUnderwriter: this.apaUnderwriter,
    sign: "",
    typeBeneficiaire: "",
    beneficiaries: [],
    codeAgent: "",
  };

  apinamerq: GetPolicyContractnoApaReq = {
    customerEmail: "",
    productCode: "",
    subscriptionProductType: 0,
    buypolicyDocuments: this.buypolicyDocuments,
    inputAPA: this.inputApa,
    quoteid: "",
  };
  agentDetails: UserModule;
  viewLifeQuotesReq: ViewLifeQuotesReq = {
    quoteid: "",
    customerid: "",
    customerEmail: "",
    agentcode: "",
  };

  viewLifeQuoteResp: ViewLifeQuoteResp;
  viewprotectaQuoteResp: ViewprotectaQuoteResp;
  viewapaQuoteResp: ViewapaQuoteResp;
  MembershipFees = 0;
  TotalAmount = 0;
  checkAgencyPolicyResp: CheckAgencyPolicyResp;
  getPolicyContractNoResp: GetPolicyContractNoResp;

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
  date: Date;

  productcode: string;
  customrId: string;
  quoteid: string;
  amtMont: number = 0;
  memfeeMont: number = 0;
  operatorfeeMont: number = 0;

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
    private quoteservice: QuoteServiceService,
    private dialog: MatDialog,
    private quoteBuyServiceService: QuoteBuyServiceService,
    private customerservice: CustomerServiceService,
    private datePipeTransformService: DatePipeTransformService,
    private currencypipe: CurrencyPipe,
    private dateAdapter: DateAdapter<Date>,
    private userService: UserService,
  ) {
    this.dateAdapter.setLocale("en-GB");
  }

  ngOnInit() {
    this.agentDetails = this.userService.getUserInfos();
    this.productcode = sessionStorage.getItem("prodtcode") || "";
    this.customrId = sessionStorage.getItem("custmrid") || "";
    this.quoteid = sessionStorage.getItem("quotid") || "";
    this.getQuoteAPADetails();

    this.handleSetMinDAte();

    this.handleInitialPaySummaryFormsVAlues();
  }

  getQuoteAPADetails() {
    if (localStorage.getItem("QUOTE_DETAILS")) {
      this.viewapaQuoteResp = JSON.parse(
        localStorage.getItem("QUOTE_DETAILS") as string,
      );
    }
  }

  handleSetMinDAte() {
    this.date = new Date();
    this.minDate = new Date();
    this.minDate.setDate(this.minDate.getDate());
  }

  handleInitialPaySummaryFormsVAlues() {
    if (
      this.viewapaQuoteResp?.apaquoteValuesObj?.tarificateurAPAObj?.premiumPaid
    ) {
      this.quoteApaSteperForms.get("paySummaryForms")?.patchValue(
        {
          amtFormControl: this.currencypipe.transform(
            this.viewapaQuoteResp?.apaquoteValuesObj?.tarificateurAPAObj?.premiumPaid
              .toString()
              .replace(/\D/g, "")
              .replace(/^ +/, ""),
            "CAD",
            "",
            "1.0-0",
            "fr",
          ),
          totamtFormControl: this.currencypipe.transform(
            this.viewapaQuoteResp?.apaquoteValuesObj?.tarificateurAPAObj?.premiumPaid
              .toString()
              .replace(/\D/g, "")
              .replace(/^ +/, ""),
            "CAD",
            "",
            "1.0-0",
            "fr",
          ),
        },
        { emitEvent: false },
      );
    }

    this.quoteApaSteperForms.get("paySummaryForms")?.patchValue({
      offernameFormControl: sessionStorage.getItem("pdtname") || "",
      memfeeFormControl: 0,
      paymntFormControl: this.date,
    });
  }

  calculateAndLogTotalMont() {
    const totalMont: number = this.amtMont + this.memfeeMont;

    this.quoteApaSteperForms.get("paySummaryForms")?.patchValue({
      totamtFormControl: totalMont,
    });
  }

  handleOnchangeMemfeeMont(event: { value: string }) {
    this.amtMont = Number(event.value);
    this.calculateAndLogTotalMont();
  }

  handleOnchangeAmtMont(event: { value: string }) {
    this.memfeeMont = Number(event.value);
    this.calculateAndLogTotalMont();
  }

  paymentMethodeTrackBy: TrackByFunction<{ value: string; label: string }> = (
    index,
    payementMethod,
  ) => payementMethod.value;

  onSaveSubmited() {
    const { paySummaryForms } = this.quoteApaSteperForms.value;

    this.customerReq.customerId = Number(this.customrId);
    this.viewLifeQuotesReq.customerEmail = "";

    this.viewLifeQuotesReq.customerid = this.customrId.toString();
    this.viewLifeQuotesReq.quoteid = this.quoteid.toString();

    this.customerservice
      .getCustomerDetails(this.customerReq)
      .subscribe((data: CustomerResp) => {
        this.customerResp = data;
        if (this.customerResp.apistatus) {
          this.quoteservice
            .APAQuoteView(this.viewLifeQuotesReq)
            .subscribe((data) => {
              this.viewapaQuoteResp = data;
              if (this.viewapaQuoteResp.apistatus) {
                if (
                  this.isElectronicPayment(
                    paySummaryForms.paymentmethodFormControl,
                  )
                ) {
                  this.quoteBuyServiceService
                    .GetSycapaycontent(this.handleSycapaycontentData())
                    .subscribe((data) => {
                      this.getSycapaycontentResp = data;
                      if (this.getSycapaycontentResp.apiStatus) {
                        this.quoteBuyServiceService.setSycapaycontentRespValue(
                          this.getSycapaycontentResp,
                        );

                        this.dialog.open(DlgCommonPaymentComponent, {
                          height: "60%",
                          width: "60%",
                        });
                      }
                    });
                } else {
                  this.quoteBuyServiceService
                    .BuyApa(this.getPolicyContractnoApaData())
                    .subscribe(async (data) => {
                      this.getPolicyContractNoResp = data;
                      if (this.getPolicyContractNoResp.apiStatus) {
                        this.dialog.open(QuoteMngquoteBuySuccessmsgComponent);
                        sessionStorage.setItem(
                          "policynum",
                          this.getPolicyContractNoResp.contractNumber,
                        );
                      }
                    });
                }
              }
            });
        }
      });
  }

  isElectronicPayment(paymentMethod: string): boolean {
    const electronicPaymentMethods: string[] = ["MP001", "Master", "VISA"];
    return electronicPaymentMethods.includes(paymentMethod);
  }

  handleSycapaycontentData() {
    const { paySummaryForms } = this.quoteApaSteperForms.value;
    const amount = Number(paySummaryForms.amtFormControl);

    const sycapaycontentData: SycapaycontentData = {
      customerEmail: this.customerResp.customerdetails.emailId ?? "",
      productCode: this.productcode,
      serializeContents: this.getPolicyContractnoApaData(),
      amount: amount ?? 0,
      mobileNo: paySummaryForms.phoneNoFormControl ?? "",
      subscriptionProductType: SubscriptionProductType.APA,
      paymentMethodType: this.handlePaymentData().paymentMethodType,
    };
    return sycapaycontentData;
  }

  handlePaymentData(): { paymentMethodType: number; channelCode: string } {
    const { paySummaryForms } = this.quoteApaSteperForms.value;

    const paymentMethodMap: {
      [key: string]: { paymentMethodType: number; channelCode: string };
    } = {
      MP001: { paymentMethodType: 0, channelCode: "MP001" },
      VISA: { paymentMethodType: 2, channelCode: "MP002" },
    };

    const defaultPaymentData = { paymentMethodType: 3, channelCode: "MP002" };

    const paymentData =
      paymentMethodMap[paySummaryForms.paymentmethodFormControl] ||
      defaultPaymentData;
    return paymentData;
  }

  getPolicyContractnoApaData(): PolicyContractnoApaData {
    const { buySummaryForms, paySummaryForms } = this.quoteApaSteperForms.value;
    const buypolicyDocuments: BuypolicyDocuments = {
      files: [buySummaryForms.uploaddoc],
      sign: buySummaryForms.sign,
    };
    const datepay = this.datePipeTransformService.dateTransfom(
      paySummaryForms.paymntFormControl,
      "yyyy-MM-dd",
    );

    const amount = Number(paySummaryForms.amtFormControl);
    const paymentValue = {
      paymentID: paySummaryForms.reeciptidFormControl ?? "",
      amount: amount,
      date: datepay,
      status: "SUCCESS",
      channelCode: paySummaryForms.paymentmethodFormControl,
    };
    const inputAPA: InputApa = {
      email: this.customerResp.customerdetails.emailId ?? "",
      payment: paymentValue,
      apaUnderwriter: this.apaUnderwriter,
      sign: buySummaryForms.sign,
      typeBeneficiaire: buySummaryForms.benfFormControl,
      beneficiaries: this.apinamerq.inputAPA.beneficiaries,
      codeAgent: buySummaryForms.agentFormControl ?? "",
    };

    const policyContractnoApaData: PolicyContractnoApaData = {
      customerEmail: this.customerResp.customerdetails.emailId ?? "",
      productCode: this.productcode,
      subscriptionProductType: 3,
      buypolicyDocuments: buypolicyDocuments,
      inputAPA: inputAPA,
      quoteid: this.quoteid,
    };

    return policyContractnoApaData;
  }
}
