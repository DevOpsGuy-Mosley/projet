import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  Inject,
  Input,
  TrackByFunction,
} from "@angular/core";
import { FormGroup } from "@angular/forms";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
<<<<<<< HEAD:src/src/app/agent-modules/agent-mandataire/quotes/manage-quotes/quote-mngquote-buy-paysummary/quote-mngquote-buy-paysummary.component.ts
=======
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
>>>>>>> a1d6890c (refactor(update-to-15): updated angular 14 to 15):src/src/app/agent-modules/qoutes/manage-quotes/quote-mngquote-buy-paysummary/quote-mngquote-buy-paysummary.component.ts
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
import { PaymentContext } from "&app/@core/utils/payment-context";
import { BuyPolicyContractAPAStrategy } from "&app/@core/utils/buy-policy-contract-apa-strategy";
import { SecapayApaPaymentStrategy } from "&app/@core/utils/secapay-apa-payments-strategy";
import { EncryptionService } from "&app/@core/services/encryption/encryption.service";
import { translateCalendar } from "&app/@core/utils/translate-calendar";
import { DialogService } from "&app/@shares/services/dialog/dialog.service";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";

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
  quoteSelectedId = "";
  isSubmitedLoading = false;
  constructor(
    private _dialogService: DialogService,
    private basicLoaderService: BasicLoaderService,
    private quoteBuyServiceService: QuoteBuyServiceService,
    private datePipeTransformService: DatePipeTransformService,
    private dateAdapter: DateAdapter<Date>,
    private userService: UserService,
    private paymentContext: PaymentContext,
    private encryptionService: EncryptionService,
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
    private cdr: ChangeDetectorRef,
  ) {}

  ngAfterViewInit() {
    this.handleSetMinDAte();
    this.dateAdapter.setLocale("en-GB");
    translateCalendar(this._locale, this._adapter);
    this.agentDetails = this.userService.getUserInfos();
    this.productcode = sessionStorage.getItem("prodtcode") || "";
    this.customrId = sessionStorage.getItem("custmrid") || "";
    this.quoteid = sessionStorage.getItem("quotid") || "";

    this.cdr.detectChanges();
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

  get phoneNoFormControlErrors() {
    const field = this.quoteApaSteperForms
      ?.get("paySummaryForms")
      ?.get("phoneNoFormControl");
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

  onSaveSubmited() {
    this.quoteBuyServiceService.isStartPaymentSubmited = true;
    this.isSubmitedLoading = true;
    const { paySummaryForms } = this.quoteApaSteperForms.value;

    this.customerReq.customerId = Number(this.customrId);

    const datepay = this.datePipeTransformService.dateTransfom(
      paySummaryForms.paymntFormControl,
      "yyyy-MM-dd",
    );

    this.viewLifeQuotesReq.customerid = this.customrId.toString();
    this.viewLifeQuotesReq.quoteid = this.quoteid.toString();

    if (isOnLinePayment(paySummaryForms?.paymentmethodFormControl)) {
      const apaPaymenrData = formatBuyApaData({
        newFormsValues: this.quoteApaSteperForms?.value,
        customerResp: this.customerResp,
        viewQuoteResp: this.viewapaQuoteResp,
        datePay: datepay,
      });
      const paymentType = PAYMENT_METHODS.find(
        (paymentMethod) =>
          paymentMethod.value === paySummaryForms.paymentmethodFormControl,
      );

      this.quoteBuyServiceService.sycapayPaymentValueFrmForms = {
        totamt: paySummaryForms.totamtFormControl,
        montant: paySummaryForms.amtFormControl,
        quoteId: this.quoteid,
        customerID: this.customerResp.customerdetails.customerID,
        telephone: paySummaryForms.phoneNoFormControl,
        emailpayeur: this.customerResp.customerdetails.emailId,
        firstname: this.customerResp.customerdetails.firstName,
        lastname: this.customerResp.customerdetails.lastName,
        productname: paySummaryForms.offernameFormControl,
        paymentMethodType: paymentType.type as number,
        operatorfee: 0,
        membershipFee: paySummaryForms.memfeeFormControl,
        productType: 3,
      };

      this.paymentContext.setPaymentStrategy(
        new SecapayApaPaymentStrategy(
          this.quoteBuyServiceService,
          this._dialogService,
          this.encryptionService,
          this.basicLoaderService,
        ),
      );

      this.paymentContext.processPayment(apaPaymenrData);

      setTimeout(() => {
        this.isSubmitedLoading = false;
      }, 4000);
    } else {
      this.paymentContext.setPaymentStrategy(
        new BuyPolicyContractAPAStrategy(
          this.quoteBuyServiceService,
          this._dialogService,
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
