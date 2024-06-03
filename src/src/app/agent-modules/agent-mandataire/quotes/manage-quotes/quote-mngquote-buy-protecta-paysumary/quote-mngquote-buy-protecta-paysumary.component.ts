import { DatePipe } from "@angular/common";
import {
  Component,
  Inject,
  Input,
  OnInit,
  TrackByFunction,
} from "@angular/core";
import { FormGroup } from "@angular/forms";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
<<<<<<< HEAD:src/src/app/agent-modules/agent-mandataire/quotes/manage-quotes/quote-mngquote-buy-protecta-paysumary/quote-mngquote-buy-protecta-paysumary.component.ts
=======
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
>>>>>>> a1d6890c (refactor(update-to-15): updated angular 14 to 15):src/src/app/agent-modules/qoutes/manage-quotes/quote-mngquote-buy-protecta-paysumary/quote-mngquote-buy-protecta-paysumary.component.ts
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
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import {
  SycapaycontentDTO,
  SycapayHtmlDetealis,
  GetSycapaycontentResp,
  Files,
  Payment,
  LifeSubscriptionDTO,
  BuypolicyDocuments,
  GetPolicyContractnoLifeReq,
  GetPolicyContractNoResp,
} from "&app/agent-modules/models/subscriptionDS";
import { UserModule } from "&app/@shares";
import { UserService } from "&app/@core/services/user-service";
import { isOnLinePayment } from "&app/@core/utils/onLinePayment";
import { PaymentContext } from "&app/@core/utils/payment-context";
import { SecapayPaymentStrategy } from "&app/@core/utils/secapay-payment-strategy";
import { BuyPolicyContractLifeStrategy } from "&app/@core/utils/buy-policy-contract-life-strategy";
import { formatSycapayProtectatLifeQuote } from "&app/@core/utils/format-sycapay-protectat-life-quote";
import { formatProtectatPaymetData } from "&app/@core/utils/format-Protectat-paymet-data";
import { PAYMENT_METHODS } from "&app/@shares/constants";
import { translateCalendar } from "&app/@core/utils/translate-calendar";
import { DialogService } from "&app/@shares/services/dialog/dialog.service";

@Component({
  selector: "app-quote-mngquote-buy-protecta-paysumary",
  templateUrl: "./quote-mngquote-buy-protecta-paysumary.component.html",
  styleUrls: ["./quote-mngquote-buy-protecta-paysumary.component.scss"],
  providers: [DatePipe],
})
export class QuoteMngquoteBuyProtectaPaysumaryComponent implements OnInit {
  @Input() viewprotectaQuoteResp: ViewprotectaQuoteResp;
  @Input() customerResp: CustomerResp;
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

  getSycapaycontentReq: SycapaycontentDTO;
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

  paymentmethods = PAYMENT_METHODS;
  isSubmitedLoading = false;

  constructor(
    private _dialogService: DialogService,
    private quoteBuyService: QuoteBuyServiceService,
    private datepipe: DatePipe,
    private dateAdapter: DateAdapter<Date>,
    private paymentContext: PaymentContext,
    private userService: UserService,
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    this.dateAdapter.setLocale("en-GB");
    translateCalendar(this._locale, this._adapter);
  }

  ngOnInit() {
    this.productcode = sessionStorage.getItem("prodtcode") || "";
    this.productcodeTonumber = Number(this.productcode);
    this.agentDetails = this.userService.getUserInfos();
    this.date = new Date();

    const datePaymntControl = this.quoteManagerSteperForms
      ?.get("paySummaryForms")
      ?.get("datePaymnt");
    //  / Log this to ensure the control exists
    if (datePaymntControl) {
      this.quoteManagerSteperForms?.get("paySummaryForms")?.patchValue({
        datePaymnt: this.datepipe.transform(this.date, "yyyy-MM-dd") || "",
      });
    }
  }

  get phoneNoFormControlErrors() {
    const field = this.quoteManagerSteperForms
      ?.get("paySummaryForms")
      ?.get("phoneNo");
    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "req_field";
      } else if (field.errors?.["pattern"]) {
        return "allow_only_number_warning";
      } else if (field.errors?.["minlength"]) {
        return "phone_number_warning";
      }
    }
    return;
  }

  paymentMethodeTrackBy: TrackByFunction<{ value: string; label: string }> = (
    _,
    payementMethod,
  ) => payementMethod.value;

  async handleSubmit() {
    const { paySummaryForms } = this.quoteManagerSteperForms.value;
    this.isSubmitedLoading = true;
    const customrId = sessionStorage.getItem("custmrid") || "";
    const quoteid = sessionStorage.getItem("quotid") || "";
    this.customerReq.customerId = Number(customrId);
    this.viewLifeQuotesReq.customerEmail = "";
    this.viewLifeQuotesReq.customerid = customrId.toString();
    this.viewLifeQuotesReq.quoteid = quoteid.toString();
    this.productcode = sessionStorage.getItem("prodtcode") || "";

    if (this.customerResp.apistatus) {
      if (this.viewprotectaQuoteResp.apistatus) {
        if (isOnLinePayment(paySummaryForms?.paymentmethod)) {
          const { newPaymenrValues } = formatSycapayProtectatLifeQuote({
            newFormsValues: this.quoteManagerSteperForms?.value,
            customerResp: this.customerResp,
            viewLifeQuoteResp: this.viewprotectaQuoteResp,
          });

          this.paymentContext.setPaymentStrategy(
            new SecapayPaymentStrategy(
              this.quoteBuyService,
              this._dialogService,
            ),
          );

          this.paymentContext.processPayment(newPaymenrValues);
          setTimeout(() => {
            this.isSubmitedLoading = false;
          }, 4000);
        } else {
          const buyLifeData = formatProtectatPaymetData({
            newFormsValues: this.quoteManagerSteperForms?.value,
            customerResp: this.customerResp,
            viewLifeQuoteResp: this.viewprotectaQuoteResp,
          });

          this.paymentContext.setPaymentStrategy(
            new BuyPolicyContractLifeStrategy(
              this.quoteBuyService,
              this._dialogService,
            ),
          );

          this.paymentContext.processPayment(buyLifeData);
        }
      }
    }
  }
}
