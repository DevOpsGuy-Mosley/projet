import {
  AfterViewInit,
  Component,
  Input,
  TrackByFunction,
} from "@angular/core";
import { FormGroup } from "@angular/forms";
import { DateAdapter } from "@angular/material/core";
import { MatDialog } from "@angular/material/dialog";
import { MessageService } from "primeng/api";
import {
  CustomerReq,
  CustomerResp,
} from "&app/agent-modules/models/CustomerDS";
import {
  ViewLifeQuotesReq,
  ViewLifeQuoteResp,
  ViewprotectaQuoteResp,
  ViewapaQuoteResp,
} from "&app/agent-modules/models/QuotesDS";

import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { UserModule } from "&app/@shares";
import { UserService } from "&app/@core/services/user-service";
import { DatePipeTransformService } from "&app/@core/services/datePipe-transform-service";
import { PAYMENT_METHODS } from "&app/@shares/constants";
import { isOnLinePayment } from "&app/@core/utils/onLinePayment";
import { formatBuyApaData } from "&app/@core/utils/format-buy-apa-data";
import { SecapayPaymentStrategy } from "&app/@core/utils/secapay-payment-strategy";
import { PaymentContext } from "&app/@core/utils/payment-context";
import { BuyPolicyContractAPAStrategy } from "&app/@core/utils/buy-policy-contract-apa-strategy";
import { formatSecapaycontentData } from "&app/@core/utils/format-secapay-content-data";

@Component({
  selector: "app-quote-mngquote-buy-paysummary",
  templateUrl: "./quote-mngquote-buy-paysummary.component.html",
  styleUrls: ["./quote-mngquote-buy-paysummary.component.scss"],
  providers: [MessageService],
})
export class QuoteMngquoteBuyPaysummaryComponent implements AfterViewInit {
  @Input() quoteApaSteperForms: FormGroup;
  @Input() viewapaQuoteResp: ViewapaQuoteResp;
  @Input() customerResp: CustomerResp;
  minDate: Date;
  customerReq: CustomerReq = {
    customerId: 0,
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
  date: Date;
  productcode: string;
  customrId: string;
  quoteid: string;

  paymentmethods = PAYMENT_METHODS;

  constructor(
    private dialog: MatDialog,
    private quoteBuyServiceService: QuoteBuyServiceService,
    private datePipeTransformService: DatePipeTransformService,
    private dateAdapter: DateAdapter<Date>,
    private userService: UserService,
    private paymentContext: PaymentContext,
  ) {
    this.dateAdapter.setLocale("en-GB");
  }

  ngAfterViewInit() {
    this.agentDetails = this.userService.getUserInfos();
    this.productcode = sessionStorage.getItem("prodtcode") || "";
    this.customrId = sessionStorage.getItem("custmrid") || "";
    this.quoteid = sessionStorage.getItem("quotid") || "";
    this.handleSetMinDAte();
  }

  handleSetMinDAte() {
    this.date = new Date();
    this.minDate = new Date();
    this.minDate.setDate(this.minDate.getDate());
  }

  paymentMethodeTrackBy: TrackByFunction<{ value: string; label: string }> = (
    _,
    payementMethod,
  ) => payementMethod.value;

  onSaveSubmited() {
    const { paySummaryForms } = this.quoteApaSteperForms.value;

    this.customerReq.customerId = Number(this.customrId);

    const datepay = this.datePipeTransformService.dateTransfom(
      paySummaryForms.paymntFormControl,
      "yyyy-MM-dd",
    );

    this.viewLifeQuotesReq.customerid = this.customrId.toString();
    this.viewLifeQuotesReq.quoteid = this.quoteid.toString();

    if (isOnLinePayment(paySummaryForms?.paymentmethod)) {
      this.paymentContext.setPaymentStrategy(
        new SecapayPaymentStrategy(this.quoteBuyServiceService, this.dialog),
      );
      const { newPaymenrValues } = formatSecapaycontentData({
        newFormsValues: this.quoteApaSteperForms?.value,
        customerResp: this.customerResp,
        viewLifeQuoteResp: this.viewLifeQuoteResp,
      });
      this.paymentContext.processPayment(newPaymenrValues);
    } else {
      this.paymentContext.setPaymentStrategy(
        new BuyPolicyContractAPAStrategy(
          this.quoteBuyServiceService,
          this.dialog,
        ),
      );
      const apaPaymenrData = formatBuyApaData({
        newFormsValues: this.quoteApaSteperForms?.value,
        customerResp: this.customerResp,
        viewQuoteResp: this.viewapaQuoteResp,
        datePay: datepay,
      });
      this.paymentContext.processPayment(apaPaymenrData);
    }
  }
}
