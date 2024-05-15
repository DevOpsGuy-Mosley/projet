import { FormateNumbeService } from "&app/@core/services/formte-number.service";
import { paymentPeriodicityCalculetor } from "&app/@core/utils/paymen-by-periodicity-calculetor";
import {
  PaymentPeriodicity,
  ViewLifeQuoteResp,
} from "&app/agent-modules/models/QuotesDS";

import { Component, Input } from "@angular/core";
import { FormGroup } from "@angular/forms";

@Component({
  selector: "app-quote-mngquote-buy-continfo",
  templateUrl: "./quote-mngquote-buy-continfo.component.html",
  styleUrls: ["./quote-mngquote-buy-continfo.component.scss"],
})
export class QuoteMngquoteBuyContinfoComponent {
  @Input() quoteManagerSteperForms: FormGroup;
  @Input() viewLifeQuoteResp: ViewLifeQuoteResp;

  paymentPeriodicity = PaymentPeriodicity;
  monthlyamt = 0;

  constructor(public formateNumbeService: FormateNumbeService) {}

  onPaymentFreq(value: number) {
    const lifeQuoteCalcObj = this.viewLifeQuoteResp?.lifeQuoteCalcObj;
    const subscriptionType = lifeQuoteCalcObj?.subscriptionType;
    const lifeQuoteCalcinputsObj = lifeQuoteCalcObj?.lifeQuoteCalcinputsObj;
    const haveExistingpolicy = lifeQuoteCalcinputsObj?.haveExistingpolicy;

    const baseAmount = haveExistingpolicy
      ? lifeQuoteCalcObj?.newContr
      : lifeQuoteCalcObj?.curntContr;

    if (subscriptionType === 0) {
      this.monthlyamt = paymentPeriodicityCalculetor(baseAmount, value);
    } else if (subscriptionType === 1) {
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
