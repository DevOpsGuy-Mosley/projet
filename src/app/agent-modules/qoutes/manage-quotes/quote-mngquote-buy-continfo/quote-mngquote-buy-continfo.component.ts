import { ProductCode } from "&app/agent-modules/models";
import {
  PaymentPeriodicity,
  ViewLifeQuoteResp,
} from "&app/agent-modules/models/QuotesDS";
import {
  Payment,
  LifeSubscriptionRequest,
  Files,
  BuypolicyDocuments,
  GetPolicyContractnoLifeReq,
} from "&app/agent-modules/models/subscriptionDS";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { CurrencyPipe } from "@angular/common";
import { Component, Input, OnInit } from "@angular/core";
import { FormGroup } from "@angular/forms";

@Component({
  selector: "app-quote-mngquote-buy-continfo",
  templateUrl: "./quote-mngquote-buy-continfo.component.html",
  styleUrls: ["./quote-mngquote-buy-continfo.component.scss"],
})
export class QuoteMngquoteBuyContinfoComponent implements OnInit {
  @Input() quoteManagerSteperForms: FormGroup;
  @Input() viewLifeQuoteResp: ViewLifeQuoteResp;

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

  hideRequired = true;
  paymentPeriodicity = PaymentPeriodicity;

  // viewLifeQuoteResp: ViewLifeQuoteResp;
  monthlyamt = 0;
  productcode: string;
  productcodeToNumber: number;

  constructor(
    private quotebuyService: QuoteBuyServiceService,
    private currencypipe: CurrencyPipe,
  ) {}

  ngOnInit() {
    this.productcode = sessionStorage.getItem("prodtcode") || "";
    this.productcodeToNumber = Number(this.productcode);

    // const qouteDetails = localStorage.getItem("QUOTE_DETAILS");

    // if (qouteDetails !== null) {
    //   this.viewLifeQuoteResp = JSON.parse(qouteDetails);
    // }
  }

  handleTransformCurrency(monthlyamt: number) {
    this.currencypipe.transform(
      monthlyamt.toString().replace(/\D/g, "").replace(/^ +/, ""),
      "CAD",
      "",
      "1.0-0",
      "fr",
    );
  }

  calculateMonthlyAmt(baseAmount: number | undefined, value: number): void {
    if (baseAmount !== undefined) {
      if (value === this.paymentPeriodicity.MONTHLY) {
        this.monthlyamt = baseAmount;
      } else if (
        value === this.paymentPeriodicity.QUARTERLY ||
        value === this.paymentPeriodicity.BIANNUAL ||
        value === this.paymentPeriodicity.YEARLY
      ) {
        const multiplier =
          value === this.paymentPeriodicity.QUARTERLY
            ? 3
            : value === this.paymentPeriodicity.BIANNUAL
              ? 6
              : 12;
        this.monthlyamt = baseAmount * multiplier;
      }
    }
  }

  onPaymentFreq(value: number) {
    if (this.productcodeToNumber === ProductCode.AZ_ASSUR_ETUDES) {
      const calcObj = this.viewLifeQuoteResp?.lifeQuoteCalcObj;
      const inputsObj = calcObj?.lifeQuoteCalcinputsObj;
      const subscriptionType = calcObj?.subscriptionType;

      if (inputsObj?.haveExistingpolicy && subscriptionType === 0) {
        this.calculateMonthlyAmt(calcObj?.newContr, value);
      } else if (!inputsObj?.haveExistingpolicy && subscriptionType === 0) {
        this.calculateMonthlyAmt(calcObj?.curntContr, value);
      } else if (subscriptionType) {
        this.calculateMonthlyAmt(calcObj?.benefitTermSav, value);
      }
    } else if (this.productcodeToNumber === ProductCode.AZ_ASSUR_RETRAITE) {
      const subscriptionType =
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.subscriptionType;

      const haveExistingpolicy =
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.lifeQuoteCalcinputsObj
          ?.haveExistingpolicy;

      if (subscriptionType === 0) {
        const baseAmount = haveExistingpolicy
          ? this.viewLifeQuoteResp?.lifeQuoteCalcObj?.newContr
          : this.viewLifeQuoteResp?.lifeQuoteCalcObj?.curntContr;

        if (value === this.paymentPeriodicity.MONTHLY) {
          this.monthlyamt = baseAmount;
        } else if (value === this.paymentPeriodicity.QUARTERLY) {
          this.monthlyamt = baseAmount * 3;
        } else if (value === this.paymentPeriodicity.BIANNUAL) {
          this.monthlyamt = baseAmount * 6;
        } else if (value === this.paymentPeriodicity.YEARLY) {
          this.monthlyamt = baseAmount * 12;
        }
      } else if (subscriptionType === 1) {
        const baseAmount =
          this.viewLifeQuoteResp?.lifeQuoteCalcObj?.benefitTermSav;

        if (value === this.paymentPeriodicity.MONTHLY) {
          this.monthlyamt = baseAmount;
        } else if (value === this.paymentPeriodicity.QUARTERLY) {
          this.monthlyamt = baseAmount * 3;
        } else if (value === this.paymentPeriodicity.BIANNUAL) {
          this.monthlyamt = baseAmount * 6;
        } else if (value === this.paymentPeriodicity.YEARLY) {
          this.monthlyamt = baseAmount * 12;
        }
      }
    }
  }

  onSubmitContratInfo() {
    this.quoteManagerSteperForms
      .get("contractInfoForms")
      ?.get("paymentfreq")
      ?.markAsTouched();

    this.quoteManagerSteperForms
      .get("contractInfoForms")
      ?.get("paymentfreq")
      ?.updateValueAndValidity();

    const payableamt = this.monthlyamt.toString();

    this.quoteManagerSteperForms.get("contractInfoForms")?.patchValue({
      payableamt: payableamt,
    });

    if (
      this.productcodeToNumber === ProductCode.AZ_ASSUR_SOLIDAS &&
      this.quotebuyService.g_fnGetsolidasbuyreq() !== null
    ) {
      this.getPolicyContractnoLifeReq = JSON.parse(
        this.quotebuyService.g_fnGetsolidasbuyreq(),
      );
      this.quotebuyService.g_fnSetsolidasbuyreq(
        JSON.stringify(this.getPolicyContractnoLifeReq),
      );
    } else if (this.productcodeToNumber === ProductCode.AZ_ASSUR_ETUDES) {
      if (
        sessionStorage.getItem("etudesbuyreq") !== null &&
        this.quotebuyService.g_fnGetetudessbuyreq() !== null
      ) {
        this.getPolicyContractnoLifeReq = JSON.parse(
          this.quotebuyService.g_fnGetetudessbuyreq(),
        );
        this.getPolicyContractnoLifeReq.lifeSubscriptionRequest = JSON.parse(
          sessionStorage.getItem("etudesbuyreq") || "",
        );
      }

      sessionStorage.setItem(
        "etudesbuyreq",
        JSON.stringify(this.getPolicyContractnoLifeReq),
      );
      this.quotebuyService.g_fnSetetudessbuyreq(
        JSON.stringify(this.getPolicyContractnoLifeReq),
      );
    } else if (this.productcodeToNumber === ProductCode.AZ_ASSUR_RETRAITE) {
      if (
        sessionStorage.getItem("retraitebuyreq") !== null &&
        this.quotebuyService.g_fnGetretraitebuyreq() !== null
      ) {
        this.getPolicyContractnoLifeReq.lifeSubscriptionRequest = JSON.parse(
          sessionStorage.getItem("retraitebuyreq") ?? "",
        );

        if (this.quotebuyService.g_fnGetretraitebuyreq() !== null) {
          this.getPolicyContractnoLifeReq = JSON.parse(
            this.quotebuyService.g_fnGetretraitebuyreq() ?? "",
          );
        }
      }

      sessionStorage.setItem(
        "retraitebuyreq",
        JSON.stringify(this.getPolicyContractnoLifeReq),
      );

      this.quotebuyService.g_fnSetretraitebuyreq(
        JSON.stringify(this.getPolicyContractnoLifeReq),
      );
    }
  }
}
