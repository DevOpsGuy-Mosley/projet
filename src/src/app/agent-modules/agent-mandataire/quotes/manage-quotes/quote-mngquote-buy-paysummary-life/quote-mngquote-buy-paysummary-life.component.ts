import { DatePipe } from "@angular/common";
import {
  AfterViewInit,
  Component,
  Inject,
  Input,
  TrackByFunction,
} from "@angular/core";
import { FormGroup } from "@angular/forms";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
<<<<<<< HEAD:src/src/app/agent-modules/agent-mandataire/quotes/manage-quotes/quote-mngquote-buy-paysummary-life/quote-mngquote-buy-paysummary-life.component.ts
=======
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
>>>>>>> a1d6890c (refactor(update-to-15): updated angular 14 to 15):src/src/app/agent-modules/qoutes/manage-quotes/quote-mngquote-buy-paysummary-life/quote-mngquote-buy-paysummary-life.component.ts
import { CustomerResp } from "&app/agent-modules/models/CustomerDS";
import { ViewLifeQuoteResp } from "&app/agent-modules/models/QuotesDS";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { PAYMENT_METHODS } from "&app/@shares/constants";
import { PaymentContext } from "&app/@core/utils/payment-context";
import { BuyPolicyContractLifeStrategy } from "&app/@core/utils/buy-policy-contract-life-strategy";
import { formatBuyLifeData } from "&app/@core/utils/format-buy-life-data";
import { isOnLinePayment } from "&app/@core/utils/onLinePayment";
import { SecapayPaymentStrategy } from "&app/@core/utils/secapay-payment-strategy";
import { formatSecapaycontentPensionData } from "&app/@core/utils/format-life-souscription-data";
import { ActivatedRoute } from "@angular/router";
import { translateCalendar } from "&app/@core/utils/translate-calendar";
import { DialogService } from "&app/@shares/services/dialog/dialog.service";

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

  date: Date;
  minDate: Date;
  quoteSelectedId = "";
  isSubmitedLoading = false;

  constructor(
    private _dialogService: DialogService,
    private quoteBuyServiceService: QuoteBuyServiceService,
    private dateAdapter: DateAdapter<Date>,
    private paymentContext: PaymentContext,
    private route: ActivatedRoute,
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    this.dateAdapter.setLocale("en-GB");
    translateCalendar(this._locale, this._adapter);
  }

  ngAfterViewInit() {
    this.quoteSelectedId = this.route.snapshot.paramMap?.get("quoteId") ?? "";

    setTimeout(() => {
      this.date = new Date();

      this.minDate = new Date();
      this.minDate.setDate(this.minDate.getDate());
    });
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

  handlePaymentSubmited() {
    this.isSubmitedLoading = true;
    const { paySummaryForms, personalInfoForms } =
      this.quoteManagerSteperForms.value;
    if (this.viewLifeQuoteResp.apistatus) {
      if (isOnLinePayment(paySummaryForms?.paymentmethod)) {
        const { newPaymenrValues } = formatSecapaycontentPensionData({
          newFormsValues: this.quoteManagerSteperForms?.value,
          customerResp: this.customerResp,
          quoteid: this.quoteSelectedId,
          viewLifeQuoteResp: this.viewLifeQuoteResp,
        });
        this.quoteBuyServiceService.paymentMethodType =
          newPaymenrValues.paymentMethodType as number;

        this.quoteBuyServiceService.sycapayPaymentValueFrmForms = {
          totamt: paySummaryForms.totamt.replace(/\s/g, ""),
          montant: paySummaryForms.amt.replace(/\s/g, ""),
          customerID: this.customerResp.customerdetails.customerID,
          telephone: paySummaryForms.phoneNo,
          quoteId: this.quoteSelectedId,
          emailpayeur: this.customerResp.customerdetails.emailId,
          firstname: personalInfoForms.firstname,
          lastname: personalInfoForms.lastname,
          productname: paySummaryForms.offername,
          paymentMethodType: newPaymenrValues.paymentMethodType as number,
          operatorfee: paySummaryForms.operatorfee,
          membershipFee: paySummaryForms.memfee.replace(/\s/g, ""),
          productType:
            this.viewLifeQuoteResp.lifeQuoteCalcObj.lifeQuoteCalcinputsObj
              .subscriptionType,
        };

        this.paymentContext.setPaymentStrategy(
          new SecapayPaymentStrategy(
            this.quoteBuyServiceService,
            this._dialogService,
          ),
        );

        this.paymentContext.processPayment(newPaymenrValues);

        setTimeout(() => {
          this.isSubmitedLoading = false;
        }, 4000);
      } else {
        const buyLifeData = formatBuyLifeData({
          newFormsValues: this.quoteManagerSteperForms?.value,
          customerResp: this.customerResp,
          viewLifeQuoteResp: this.viewLifeQuoteResp,
        });

        this.paymentContext.setPaymentStrategy(
          new BuyPolicyContractLifeStrategy(
            this.quoteBuyServiceService,
            this._dialogService,
          ),
        );

        this.paymentContext.processPayment(buyLifeData);
      }
    }
  }
}
