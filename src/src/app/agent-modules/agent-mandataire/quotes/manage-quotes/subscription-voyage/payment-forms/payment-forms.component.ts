import { DatePipeTransformService } from "&app/@core/services/datePipe-transform-service";
import { EncryptionService } from "&app/@core/services/encryption/encryption.service";
import { getPaymentMethodeType } from "&app/@core/utils/getPaymentMethodeType";
import { isOnLinePayment } from "&app/@core/utils/onLinePayment";
import { PaymentContext } from "&app/@core/utils/payment-context";
import { VoyagePaymentStrategy } from "&app/@core/utils/voyagePaymentStrategy/VoyagePaymentStrategy";
import { PAYMENT_METHODS } from "&app/@shares/constants";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import { DialogService } from "&app/@shares/services/dialog/dialog.service";
import {
  CustomerDS,
  ProductCode,
  SubscriptionProductType,
} from "&app/agent-modules/models";
import {
  QuotesAzVoyageCalcQuoteResp,
  VoyageSubscriptionSteperForms,
} from "&app/agent-modules/models/azVoyage.module";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { Component, Input, TrackByFunction } from "@angular/core";
import { FormGroup } from "@angular/forms";

@Component({
  selector: "app-payment-forms",
  templateUrl: "./payment-forms.component.html",
  styleUrls: ["./payment-forms.component.scss"],
})
export class PaymentFormsComponent {
  @Input() subscriptionSteperForms: FormGroup<VoyageSubscriptionSteperForms>;
  @Input() saveQuoteReqObj: QuotesAzVoyageCalcQuoteResp;
  @Input() customerdetails: CustomerDS;
  paymentmethods = PAYMENT_METHODS;

  minDate = new Date();

  isSubmitedLoading = false;

  constructor(
    private datePipeTransformService: DatePipeTransformService,
    private quoteBuyService: QuoteBuyServiceService,
    private paymentContext: PaymentContext,
    private encryptionService: EncryptionService,
    private _dialogService: DialogService,
    private basicLoaderService: BasicLoaderService,
  ) {}

  paymentMethodeTrackBy: TrackByFunction<{ value: string; label: string }> = (
    _,
    payementMethod,
  ) => payementMethod.value;

  get productNameErrors() {
    const field = this.subscriptionSteperForms
      ?.get("paySummaryForms")
      ?.get("productName");
    if (field?.errors && (field.touched || field.dirty)) {
      return "productFieldRequired";
    }
    return undefined;
  }

  get amountErrors() {
    const field = this.subscriptionSteperForms
      ?.get("paySummaryForms")
      ?.get("amount");
    if (field?.errors && (field.touched || field.dirty)) {
      return "amountFieldRequired";
    }
    return undefined;
  }

  get totalAmountErrors() {
    const field = this.subscriptionSteperForms
      ?.get("paySummaryForms")
      ?.get("totalAmount");
    if (field?.errors && (field.touched || field.dirty)) {
      return "totalAmountFieldRequired";
    }
    return undefined;
  }

  get agencyCodeErrors() {
    const field = this.subscriptionSteperForms
      ?.get("paySummaryForms")
      ?.get("agencyCode");
    if (field?.errors && (field.touched || field.dirty)) {
      return "agentCodeFieldRequired";
    }
    return undefined;
  }

  get datePaymntErrors() {
    const field = this.subscriptionSteperForms
      ?.get("paySummaryForms")
      ?.get("datePaymnt");
    if (field?.errors && (field.touched || field.dirty)) {
      return "datePaymntFieldRequired";
    }
    return undefined;
  }

  get paymentMethodErrors() {
    const field = this.subscriptionSteperForms
      ?.get("paySummaryForms")
      ?.get("paymentMethod");
    if (field?.errors && (field.touched || field.dirty)) {
      return "paymentMethodFieldRequired";
    }
    return undefined;
  }

  get phnPhoneNoErrors() {
    const field = this.subscriptionSteperForms
      ?.get("paySummaryForms")
      ?.get("phnPhoneNo");
    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "req_field";
      } else if (field.errors?.["pattern"]) {
        return "allow_only_number_warning";
      } else if (field.errors?.["minlength"]) {
        return "phone_number_warning";
      }
    }
    return undefined;
  }

  handleSaveSubmited() {
    this.isSubmitedLoading = true;

    const paySummaryForms =
      this.subscriptionSteperForms?.get("paySummaryForms").value;

    this.quoteBuyService.sycapayPaymentValueFrmForms =
      this.formatToPaymentData();

    if (isOnLinePayment(paySummaryForms.paymentMethod)) {
      this.paymentContext.setPaymentStrategy(
        new VoyagePaymentStrategy(
          this.quoteBuyService,
          this._dialogService,
          this.encryptionService,
          this.basicLoaderService,
        ),
      );

      this.paymentContext.processPayment(
        this.formateFormsDataToSubscriptionDto(),
      );

      setTimeout(() => {
        this.isSubmitedLoading = false;
      }, 4000);
    }
  }

  formateFormsDataToSubscriptionDto() {
    const { travelerInformationForms, formsSummary, paySummaryForms } =
      this.subscriptionSteperForms.value;

    const payment = {
      paymentID: paySummaryForms.reciptId,
      amount: paySummaryForms.amount.toString().replace(/\s/g, ""),
      date: this.datePipeTransformService.dateTransfom(
        paySummaryForms.datePaymnt,
        "dd/MM/YYY",
      ),
      status: "SUCCESS",
      channelCode: paySummaryForms.paymentMethod,
    };

    const assure = {
      address: travelerInformationForms.postalAddress ?? "",
      birthdate: travelerInformationForms.dob ?? "",
      birthplace: travelerInformationForms.birthplace ?? "",
      email: travelerInformationForms.email ?? "",
      firstname: travelerInformationForms.firstname ?? "",
      gender: travelerInformationForms.gender ?? "",
      lastname: travelerInformationForms.lastname ?? "",
      nationalite: travelerInformationForms.nationalite ?? "",
      numPassport: travelerInformationForms.passportNumber ?? "",
      phone: travelerInformationForms.contact ?? "",
      profession: travelerInformationForms.profession ?? "",
    };

    const data = {
      ProductCode: ProductCode.ASSUR_VOYAGE,
      saveQuoteReqObj: this.saveQuoteReqObj,
      buypolicyDocuments: {
        files: [travelerInformationForms.iddocumentNameRecto],
        sign: formsSummary.sign,
      },

      inputVoyageSubscription: {
        email: travelerInformationForms.email ?? "",
        numDevis: this.saveQuoteReqObj.numDevis ?? "",
        codeAgent: paySummaryForms.agencyCode ?? "",
        payment: payment,
        assure,
        effectiveDate: this.datePipeTransformService.dateTransfom(
          formsSummary.effectiveDate,
          "dd/MM/YYY",
        ),
        sign: formsSummary.sign,
        subscriptionProductType: SubscriptionProductType.voyageSubscriptionType,
      },
    };
    return data;
  }

  formatToPaymentData() {
    const { travelerInformationForms, paySummaryForms } =
      this.subscriptionSteperForms.value;
    return {
      totamt: paySummaryForms.totalAmount.toString().replace(/\s/g, ""),
      montant: Number(paySummaryForms.amount.toString().replace(/\s/g, "")),
      customerID: this.customerdetails.customerID,
      telephone: paySummaryForms.phnPhoneNo,
      quoteId: this.saveQuoteReqObj.numDevis,
      emailpayeur: this.customerdetails.emailId,
      firstname: travelerInformationForms.firstname,
      lastname: travelerInformationForms.lastname,
      productname: paySummaryForms.productName,
      paymentMethodType: getPaymentMethodeType(paySummaryForms.paymentMethod)
        .paymentMethodType,
      operatorfee: paySummaryForms.operatorFee,
      membershipFee: 0,
      productType: SubscriptionProductType.voyageSubscriptionType,
    };
  }
}
