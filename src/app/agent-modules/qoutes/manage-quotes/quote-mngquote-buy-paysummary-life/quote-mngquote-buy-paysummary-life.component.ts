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
import { DlgCommonPaymentComponent } from "&app/agent-modules/dlg-common-payment/dlg-common-payment.component";
import { CustomerResp } from "&app/agent-modules/models/CustomerDS";
import { ViewLifeQuoteResp } from "&app/agent-modules/models/QuotesDS";
import { Errors } from "&app/agent-modules/models/commonDS";
import {
  SycapaycontentDTO,
  SubscriptionProductType,
  SycapayHtmlDetealis,
  GetSycapaycontentResp,
} from "&app/agent-modules/models/subscriptionDS";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { PAYMENT_METHODS } from "&app/@shares/constants";
import { PaymentContext } from "&app/@core/utils/payment-context";
import { BuyPolicyContractLifeStrategy } from "&app/@core/utils/buy-policy-contract-life-strategy";
import { formatBuyLifeData } from "&app/@core/utils/format-buy-life-data";
import { isOnLinePayment } from "&app/@core/utils/onLinePayment";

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

  totalamount: number;

  productcode: string;
  date: Date;
  minDate: Date;

  constructor(
    private dialog: MatDialog,
    private quoteBuyServiceService: QuoteBuyServiceService,
    private dateAdapter: DateAdapter<Date>,
    private paymentContext: PaymentContext,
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
    const { paySummaryForms } = this.quoteManagerSteperForms.value;

    if (this.viewLifeQuoteResp.apistatus) {
      if (isOnLinePayment(paySummaryForms?.paymentmethod)) {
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
        const buyLifeData = formatBuyLifeData({
          newFormsValues: this.quoteManagerSteperForms?.value,
          customerResp: this.customerResp,
          viewLifeQuoteResp: this.viewLifeQuoteResp,
        });

        this.paymentContext.setPaymentStrategy(
          new BuyPolicyContractLifeStrategy(
            this.quoteBuyServiceService,
            this.dialog,
          ),
        );

        this.paymentContext.processPayment(buyLifeData);
      }
    }
  }

  private getSecapaycontentData() {
    const { paySummaryForms } = this.quoteManagerSteperForms.value;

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
}
