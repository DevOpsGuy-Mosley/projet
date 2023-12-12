import { CurrencyPipe, DatePipe } from "@angular/common";
import {
  Component,
  Input,
  OnChanges,
  OnInit,
  SimpleChanges,
  TrackByFunction,
} from "@angular/core";
import { FormGroup } from "@angular/forms";
import { DateAdapter } from "@angular/material/core";
import { MatDialog } from "@angular/material/dialog";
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
import { Errors } from "&app/agent-modules/models/commonDS";
import {
  Payment,
  LifeSubscriptionRequest,
  Files,
  BuypolicyDocuments,
  GetPolicyContractnoLifeReq,
  Insured,
  GetSycapaycontentReq,
  SubscriptionProductType,
  SycapayHtmlDetealis,
  GetSycapaycontentResp,
  CheckAgencyPolicyResp,
  GetPolicyContractNoResp,
} from "&app/agent-modules/models/subscriptionDS";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import { UserModule } from "&app/@shares";
import { UserService } from "&app/@core/services/user-service";
import { ProductCode, ProductName } from "&app/agent-modules/models";

@Component({
  selector: "app-quote-mngquote-buy-paysummary-life",
  templateUrl: "./quote-mngquote-buy-paysummary-life.component.html",
  styleUrls: ["./quote-mngquote-buy-paysummary-life.component.scss"],
  providers: [DatePipe],
})
export class QuoteMngquoteBuyPaysummaryLifeComponent implements OnInit {
  minDate: Date;
  hideRequired = "true";
  customerReq: CustomerReq = {
    customerId: 0,
  };

  customerResp: CustomerResp;
  customerDS: CustomerDS;
  agentDetails: UserModule;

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

  viewLifeQuotesReq: ViewLifeQuotesReq = {
    quoteid: "",
    customerid: "",
    customerEmail: "",
    agentcode: "",
  };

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

  viewLifeQuoteResp: ViewLifeQuoteResp;
  viewprotectaQuoteResp: ViewprotectaQuoteResp;
  viewapaQuoteResp: ViewapaQuoteResp;
  MembershipFees = 0;
  TotalAmount = 0;
  checkAgencyPolicyResp: CheckAgencyPolicyResp;
  getPolicyContractNoResp: GetPolicyContractNoResp;
  totalamount: number;

  productcode: string;
  productCodeToNumber: number;
  date: Date;
  amtMont: number = 0;
  memfeeMont: number = 0;
  operatorfeeMont: number = 0;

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
    private quoteservice: QuoteServiceService,
    private dialog: MatDialog,
    private quoteBuyServiceService: QuoteBuyServiceService,
    private customerservice: CustomerServiceService,
    private datepipe: DatePipe,
    private currencypipe: CurrencyPipe,
    private dateAdapter: DateAdapter<Date>,
    private userService: UserService,
  ) {
    this.dateAdapter.setLocale("en-GB");
  }

  ngOnInit() {
    this.agentDetails = this.userService.getUserInfos();
    this.date = new Date();
    if (localStorage.getItem("QUOTE_DETAILS") !== null) {
      this.viewLifeQuoteResp = JSON.parse(
        localStorage.getItem("QUOTE_DETAILS") as string,
      );
    }

    this.quoteManagerSteperForms.get("paySummaryForms")?.patchValue({
      paymntFormControl: this.date,
      offername: this.viewLifeQuoteResp?.lifeQuoteCalcObj?.product ?? "",
    });

    this.productcode = sessionStorage.getItem("prodtcode") || "";
    this.productCodeToNumber = Number(this.productcode);

    if (
      this.viewLifeQuoteResp?.lifeQuoteCalcObj?.lifeQuoteCalcinputsObj
        .haveExistingpolicy &&
      this.viewLifeQuoteResp?.lifeQuoteCalcObj?.subscriptionType === 0
    ) {
      this.totalamount =
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.newContr + 10000;

      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.newContr) {
        this.quoteManagerSteperForms.get("paySummaryForms")?.patchValue({
          amtFormControl: this.currencypipe.transform(
            this.viewLifeQuoteResp?.lifeQuoteCalcObj?.newContr
              .toString()
              .replace(/\D/g, "")
              .replace(/^ +/, ""),
            "CAD",
            "",
            "1.0-0",
            "fr",
          ),
        });
      }

      if (
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.lifeQuoteCalcinputsObj
          .haveExistingpolicy
      ) {
        this.quoteManagerSteperForms.get("paySummaryForms")?.patchValue({
          totamtFormControl: this.currencypipe.transform(
            (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.newContr + 10000)
              .toString()
              .replace(/\D/g, "")
              .replace(/^ +/, ""),
            "CAD",
            "",
            "1.0-0",
            "fr",
          ),
        });
      }
    } else if (
      !this.viewLifeQuoteResp?.lifeQuoteCalcObj?.lifeQuoteCalcinputsObj
        .haveExistingpolicy &&
      !this.viewLifeQuoteResp?.lifeQuoteCalcObj?.subscriptionType
    ) {
      this.totalamount =
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.curntContr + 10000;

      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.curntContr) {
        this.quoteManagerSteperForms.get("paySummaryForms")?.patchValue(
          {
            amtFormControl: this.currencypipe.transform(
              this.viewLifeQuoteResp?.lifeQuoteCalcObj?.curntContr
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
      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.curntContr + 10000) {
        this.quoteManagerSteperForms.get("paySummaryForms")?.patchValue(
          {
            totamtFormControl: this.currencypipe.transform(
              (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.curntContr + 10000)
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
    } else if (
      this.viewLifeQuoteResp?.lifeQuoteCalcObj?.subscriptionType === 1
    ) {
      this.totalamount =
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.benefitTermSav + 10000;

      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.benefitTermSav) {
        this.quoteManagerSteperForms.get("paySummaryForms")?.patchValue(
          {
            amtFormControl: this.currencypipe.transform(
              this.viewLifeQuoteResp?.lifeQuoteCalcObj?.benefitTermSav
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
      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.benefitTermSav + 10000) {
        this.quoteManagerSteperForms.get("paySummaryForms")?.patchValue(
          {
            totamtFormControl: this.currencypipe.transform(
              (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.benefitTermSav + 10000)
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
    }

    let pdtname = "";
    if (this.productCodeToNumber === ProductCode.AZ_ASSUR_SOLIDAS) {
      pdtname = ProductName.AZ_ASSUR_SOLIDAS;
    } else if (this.productCodeToNumber === ProductCode.AZ_ASSUR_ETUDES) {
      pdtname = ProductName.AZ_ASSUR_ETUDES;
    } else if (this.productCodeToNumber === ProductCode.AZ_ASSUR_RETRAITE) {
      pdtname = ProductName.AZ_ASSUR_RETRAITE;
    }

    if (this.productCodeToNumber === ProductCode.AZ_ASSUR_SOLIDAS) {
      this.quoteManagerSteperForms.get("paySummaryForms")?.patchValue({
        offernameFormControl: pdtname,
        memfeeFormControl: "10 000",
        operatorfeeFormControl: 0,
        agencycodeFormControl: this.agentDetails.codedp,
      });
    } else if (this.productCodeToNumber === ProductCode.AZ_ASSUR_ETUDES) {
      this.quoteManagerSteperForms.get("paySummaryForms")?.patchValue({
        offernameFormControl: pdtname,
        memfeeFormControl: "10 000",
        operatorfeeFormControl: 0,
        agencycodeFormControl: this.agentDetails.codedp,
      });
    } else if (this.productCodeToNumber === ProductCode.AZ_ASSUR_RETRAITE) {
      this.quoteManagerSteperForms.get("paySummaryForms")?.patchValue({
        offernameFormControl: pdtname,
        memfeeFormControl: "10 000",
        operatorfeeFormControl: 0,
        agencycodeFormControl: this.agentDetails.codedp,
      });
    }

    this.minDate = new Date();
    this.minDate.setDate(this.minDate.getDate());
  }

  calculateAndLogTotalMont() {
    const totalMont: number =
      this.amtMont + this.memfeeMont + this.operatorfeeMont;

    this.quoteManagerSteperForms.get("paySummaryForms")?.patchValue({
      totamt: totalMont,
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

  handleOnchangeOperatorfeeMont(event: { value: string }) {
    this.operatorfeeMont = Number(event.value);
    this.calculateAndLogTotalMont();
  }

  paymentMethodeTrackBy: TrackByFunction<{ value: string; label: string }> = (
    index,
    payementMethod,
  ) => payementMethod.value;

  handlePaymentSubmited() {
    this.updateValueAndValidityForm();

    const customrId = sessionStorage.getItem("custmrid") || "";
    const quoteid = sessionStorage.getItem("quotid") || "";
    const paySummaryForms =
      this.quoteManagerSteperForms?.value?.paySummaryForms;

    this.customerReq.customerId = Number(customrId);

    this.viewLifeQuotesReq = {
      quoteid: quoteid.toString() ?? "",
      customerid: customrId.toString() ?? "",
      customerEmail: "",
      agentcode: "",
    };

    this.customerservice
      .getCustomerDetails(this.customerReq)
      .subscribe((data: CustomerResp) => {
        this.customerResp = data;
        if (this.customerResp.apistatus) {
          this.quoteservice
            .LifeQuotesView(this.viewLifeQuotesReq)
            .subscribe((data) => {
              this.viewLifeQuoteResp = data;

              if (this.viewLifeQuoteResp.apistatus) {
                if (
                  paySummaryForms?.paymentmethod === "MP001" ||
                  paySummaryForms?.paymentmethod === "Master" ||
                  paySummaryForms?.paymentmethod === "VISA"
                ) {
                  this.quoteBuyServiceService
                    .GetSycapaycontent(this.getSecapaycontentData())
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
                    .BuyLife(this.handleformatBuyLifeData())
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

  updateValueAndValidityForm() {
    this.quoteManagerSteperForms
      .get("paySummaryForms")
      ?.get("offername")
      ?.markAsTouched();

    this.quoteManagerSteperForms
      .get("paySummaryForms")
      ?.get("offername")
      ?.updateValueAndValidity();

    this.quoteManagerSteperForms
      .get("paySummaryForms")
      ?.get("amt")
      ?.markAsTouched();

    this.quoteManagerSteperForms
      .get("paySummaryForms")
      ?.get("amt")
      ?.updateValueAndValidity();

    this.quoteManagerSteperForms
      .get("paySummaryForms")
      ?.get("memfee")
      ?.markAsTouched();

    this.quoteManagerSteperForms
      .get("paySummaryForms")
      ?.get("memfee")
      ?.updateValueAndValidity();

    this.quoteManagerSteperForms
      .get("paySummaryForms")
      ?.get("totamt")
      ?.markAsTouched();

    this.quoteManagerSteperForms
      .get("paySummaryForms")
      ?.get("totamt")
      ?.updateValueAndValidity();

    this.quoteManagerSteperForms
      .get("paySummaryForms")
      ?.get("agencycode")
      ?.markAsTouched();

    this.quoteManagerSteperForms
      .get("paySummaryForms")
      ?.get("agencycode")
      ?.updateValueAndValidity();

    this.quoteManagerSteperForms
      .get("paySummaryForms")
      ?.get("reeciptid")
      ?.markAsTouched();

    this.quoteManagerSteperForms
      .get("paySummaryForms")
      ?.get("reeciptid")
      ?.updateValueAndValidity();

    this.quoteManagerSteperForms
      .get("paySummaryForms")
      ?.get("paymnt")
      ?.markAsTouched();

    this.quoteManagerSteperForms
      .get("paySummaryForms")
      ?.get("paymnt")
      ?.updateValueAndValidity();

    this.quoteManagerSteperForms
      .get("paySummaryForms")
      ?.get("paymentmethod")
      ?.markAsTouched();

    this.quoteManagerSteperForms
      .get("paySummaryForms")
      ?.get("paymentmethod")
      ?.updateValueAndValidity();

    this.quoteManagerSteperForms
      .get("paySummaryForms")
      ?.get("phoneNo")
      ?.markAsTouched();

    this.quoteManagerSteperForms
      .get("paySummaryForms")
      ?.get("phoneNo")
      ?.updateValueAndValidity();
  }

  getSecapaycontentData() {
    const paySummaryForms =
      this.quoteManagerSteperForms?.value?.paySummaryForms;

    const data = {
      customerEmail: this.customerResp?.customerdetails?.emailId || "",
      productCode: this.productcode || "",
      serializeContents: this.getSycapaycontentReq?.serializeContents ?? "",
      amount: this.totalamount ?? 0,
      mobileNo: paySummaryForms?.phoneNo ?? "",
      subscriptionProductType: SubscriptionProductType.Life ?? 0,
      paymentMethodType: paySummaryForms?.paymentmethod,
    };
    return data;
  }

  handleformatBuyLifeData() {
    const formsValues = this.quoteManagerSteperForms?.value?.buySummaryForms;
    const paySummaryForms =
      this.quoteManagerSteperForms?.value?.paySummaryForms;

    let artblBenificiary = [];
    if (sessionStorage.getItem("arbenificiarylife")) {
      artblBenificiary = JSON.parse(
        sessionStorage.getItem("arbenificiarylife") as string,
      );
    }

    const fromData = {
      customerEmail: this.customerResp?.customerdetails?.emailId || "",
      productCode: this.productcode || "",
      quoteid: sessionStorage.getItem("quotid") || "",
      buypolicyDocuments: {
        files: [
          this.quoteManagerSteperForms?.value?.personalInfoForms.uploaddoc,
        ],
        sign: formsValues?.sign,
      },
      subscriptionProductType:
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.lifeQuoteCalcinputsObj
          .subscriptionType ?? 0,
      lifeSubscriptionRequest: {
        subscriberEmail: this.customerResp?.customerdetails?.emailId || "",
        planCode:
          this.viewLifeQuoteResp?.lifeQuoteCalcObj?.lifeQuoteCalcinputsObj
            .plancode ?? 0,
        bankCode: "CI001",
        bankBranchCode: "10001",
        accountNumber: "01234567891234",
        monthlyContribution:
          this.viewLifeQuoteResp?.lifeQuoteCalcObj?.lifeQuoteCalcinputsObj
            .curntMonthContribution ?? 0,
        annualDeathPremium:
          this.viewLifeQuoteResp?.lifeQuoteCalcObj?.annualdeathpremium ?? 0,
        guaranteedCapital: Number(sessionStorage.getItem("guarancaptl")) ?? 0,
        periodicity: formsValues.paymntfreqFormControl ?? "",
        durationOfContribution:
          this.viewLifeQuoteResp?.lifeQuoteCalcObj?.lifeQuoteCalculatedValuesObj
            .duree_garDC_restante ?? 0,
        retirementAge:
          this.viewLifeQuoteResp?.lifeQuoteCalcObj?.lifeQuoteCalcinputsObj
            .retirementAge ?? "",
        insureds: [
          {
            identityDocumentCode: formsValues.docnoFormControl,
            principal: true,
            sign: formsValues?.sing,
            bloodPressure:
              this.getPolicyContractnoLifeReq?.lifeSubscriptionRequest
                ?.insureds?.[0]?.bloodPressure ?? "",
            weight: Number(formsValues.weightFormControl) ?? 0,
            height: Number(formsValues.heightFormControl) ?? 0,
            birthdate: this.customerResp?.customerdetails?.dob,
            email: this.customerResp?.customerdetails.emailId,
            phone: this.customerResp?.customerdetails.phoneNumber,
            lastname: formsValues?.lastnameFormControl,
            firstname: formsValues?.firstnameFormControl,
            title: formsValues?.titleFormControl,
            gender: formsValues?.genderFormControl,
            identityDocumentNumber: formsValues?.iddocFormControl,
            healthResponses:
              this.getPolicyContractnoLifeReq?.lifeSubscriptionRequest
                ?.insureds?.[0]?.healthResponses,
          },
        ],
        beneficiaries: artblBenificiary,
        payment: {
          paymentID: paySummaryForms?.reeciptid,
          amount: paySummaryForms.totamt ?? 0,
          date:
            this.datepipe.transform(paySummaryForms.paymnt, "yyyy-MM-dd") ?? "",
          status: "SUCCESS",
          channelCode: paySummaryForms.paymentmethod ?? "",
        },
        representativeAgentCode: paySummaryForms.agencycode ?? "",
      },
    };
    return fromData;
  }
}
