import { paymentPeriodicityCalculetor } from "&app/@core/utils/paymen-by-periodicity-calculetor";
import {
  PaymentPeriodicity,
  ViewLifeQuoteResp,
} from "&app/agent-modules/models/QuotesDS";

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

  paymentPeriodicity = PaymentPeriodicity;
  monthlyamt = 0;
  productcode: string;
  productcodeToNumber: number;

  constructor(private currencypipe: CurrencyPipe) {}

  ngOnInit() {
    this.productcode = sessionStorage.getItem("prodtcode") || "";
    this.productcodeToNumber = Number(this.productcode);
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

  onPaymentFreq(value: number) {
    const lifeQuoteCalcObj = this.viewLifeQuoteResp?.lifeQuoteCalcObj;
    const subscriptionType = lifeQuoteCalcObj?.subscriptionType;
    const lifeQuoteCalcinputsObj = lifeQuoteCalcObj?.lifeQuoteCalcinputsObj;
    const haveExistingpolicy = lifeQuoteCalcinputsObj?.haveExistingpolicy;

    const baseAmount = haveExistingpolicy
      ? lifeQuoteCalcObj?.newContr
      : lifeQuoteCalcObj?.curntContr;

    if (!subscriptionType) {
      this.monthlyamt = paymentPeriodicityCalculetor(baseAmount, value);
    } else if (subscriptionType) {
      this.monthlyamt = paymentPeriodicityCalculetor(
        lifeQuoteCalcObj?.benefitTermSav,
        value,
      );
    }
  }

  onSubmitContratInfo() {
    this.quoteManagerSteperForms.get("contractInfoForms")?.patchValue({
      payableamt: this.monthlyamt,
    });
  }
}
