import { DatePipe } from "@angular/common";
import {
  AfterViewInit,
  Component,
  Input,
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
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { PAYMENT_METHODS } from "&app/@shares/constants";

@Component({
  selector: "app-quote-mngquote-buy-paysummary-life",
  templateUrl: "./quote-mngquote-buy-paysummary-life.component.html",
  styleUrls: ["./quote-mngquote-buy-paysummary-life.component.scss"],
  providers: [DatePipe],
})
export class QuoteMngquoteBuyPaysummaryLifeComponent implements AfterViewInit {
  @Input() viewLifeQuoteResp: ViewLifeQuoteResp;
  @Input() quoteManagerSteperForms: FormGroup;
  @Input() customerResp: CustomerResp;

  paymentmethods = PAYMENT_METHODS;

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

  viewprotectaQuoteResp: ViewprotectaQuoteResp;
  viewapaQuoteResp: ViewapaQuoteResp;
  MembershipFees = 0;
  TotalAmount = 0;
  checkAgencyPolicyResp: CheckAgencyPolicyResp;
  getPolicyContractNoResp: GetPolicyContractNoResp;
  totalamount: number;

  productcode: string;
  date: Date;
  minDate: Date;

  constructor(
    private dialog: MatDialog,
    private quoteBuyServiceService: QuoteBuyServiceService,
    private datepipe: DatePipe,
    private dateAdapter: DateAdapter<Date>,
  ) {}

  ngAfterViewInit() {
    setTimeout(() => {
      this.dateAdapter.setLocale("en-GB");
      this.date = new Date();

      this.minDate = new Date();
      this.minDate.setDate(this.minDate.getDate());
    });
  }

  paymentMethodeTrackBy: TrackByFunction<{ value: string; label: string }> = (
    _,
    payementMethod,
  ) => payementMethod.value;

  handlePaymentSubmited() {
    const paySummaryForms =
      this.quoteManagerSteperForms?.value?.paySummaryForms;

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
          .BuyPolicyContractnoLife(this.handleformatBuyLifeData())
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
    const { buySummaryForms, personalInfoForms, paySummaryForms } =
      this.quoteManagerSteperForms.value;
    let artblBenificiary = [];
    if (sessionStorage.getItem("arbenificiarylife")) {
      artblBenificiary = JSON.parse(
        sessionStorage.getItem("arbenificiarylife") as string,
      );
    }
    const guarancaptl = sessionStorage.getItem("guarancaptl") ?? "0";
    const birthdate =
      this.customerResp?.customerdetails?.dob === "" ||
      !this.customerResp?.customerdetails?.dob
        ? "2000-01-16"
        : this.customerResp?.customerdetails?.dob;

    const dataValues = {
      customerEmail: this.customerResp?.customerdetails?.emailId || "",
      productCode: this.productcode || "",
      quoteid: sessionStorage.getItem("quotid") || "",
      buypolicyDocuments: {
        files: [
          this.quoteManagerSteperForms?.value?.personalInfoForms?.uploaddoc,
        ],
        sign: buySummaryForms.sign,
      },
      subscriptionProductType: SubscriptionProductType.Life,

      lifeSubscriptionRequest: {
        subscriberEmail: this.customerResp?.customerdetails?.emailId || "",
        planCode:
          this.viewLifeQuoteResp?.lifeQuoteCalcObj?.lifeQuoteCalcinputsObj
            ?.plancode ?? 0,

        bankCode: "CI001",
        bankBranchCode: "10001",
        accountNumber: "",
        monthlyContribution:
          this.viewLifeQuoteResp?.lifeQuoteCalcObj?.lifeQuoteCalcinputsObj
            ?.curntMonthContribution ?? 0,
        annualDeathPremium:
          this.viewLifeQuoteResp?.lifeQuoteCalcObj?.annualdeathpremium ?? 0,
        guaranteedCapital: parseFloat(guarancaptl) ?? 0,
        periodicity: parseInt(buySummaryForms?.paymntfreqFormControl ?? 0),
        durationOfContribution:
          this.viewLifeQuoteResp?.lifeQuoteCalcObj?.lifeQuoteCalculatedValuesObj
            ?.duree_garDC_restante ?? 0,
        retirementAge:
          this.viewLifeQuoteResp?.lifeQuoteCalcObj?.lifeQuoteCalcinputsObj
            ?.retirementAge ?? 0,
        insureds: [
          {
            iddocumentNameRecto: personalInfoForms.iddocumentNameRecto.content,
            iddocumentNameVerso: personalInfoForms.iddocumentNameVerso.content,
            identityDocumentCode: buySummaryForms.iddocFormControl,
            identityDocumentNumber: buySummaryForms?.docnoFormControl,
            gender: buySummaryForms?.genderFormControl,
            title: personalInfoForms?.title,
            firstname: buySummaryForms?.firstnameFormControl,
            lastname: buySummaryForms?.lastnameFormControl,
            phone: this.customerResp?.customerdetails?.phoneNumber,
            email: this.customerResp?.customerdetails?.emailId,
            birthdate: birthdate,
            weight: buySummaryForms.weightFormControl ?? 0,
            height: buySummaryForms.heightFormControl ?? 0,
            bloodPressure:
              this.getPolicyContractnoLifeReq?.lifeSubscriptionRequest
                ?.insureds?.[0]?.bloodPressure ?? "",
            sign: buySummaryForms.sign ?? "",
            principal: true,
            healthResponses:
              this.getPolicyContractnoLifeReq?.lifeSubscriptionRequest
                ?.insureds?.[0]?.healthResponses ?? [],
          },
        ],
        beneficiaries: artblBenificiary ?? [],
        payment: {
          paymentID: paySummaryForms?.reeciptid,
          amount: parseInt(paySummaryForms.totamt) ?? 0,
          date:
            this.datepipe.transform(paySummaryForms.paymnt, "yyyy-MM-dd") ?? "",
          channelCode: paySummaryForms.paymentmethod ?? "",
          status: "SUCCESS",
        },

        representativeAgentCode: paySummaryForms.agencycode ?? "",
      },
    };
    return dataValues;
  }
}
