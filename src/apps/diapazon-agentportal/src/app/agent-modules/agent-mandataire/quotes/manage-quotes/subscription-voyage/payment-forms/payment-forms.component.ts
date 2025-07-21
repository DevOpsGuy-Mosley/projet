import { DatePipeTransformService } from "&app/@core/services/datePipe-transform-service";
import { EncryptionService } from "&app/@core/services/encryption/encryption.service";
import { formatAmount } from "&app/@core/utils/formatAmount";
import { getPaymentMethodeType } from "&app/@core/utils/getPaymentMethodeType";
import { isOnLinePayment } from "&app/@core/utils/onLinePayment";
import { PaymentContext } from "&app/@core/utils/payment-context";
import { VoyagePaymentStrategy } from "&app/@core/utils/voyagePaymentStrategy/VoyagePaymentStrategy";
import { PAYMENT_METHODS, PaymentMethodeType } from "&app/@shares/constants";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import { DialogService } from "&app/@shares/services/dialog/dialog.service";
import {
  CustomerDS,
  ProductCode,
  SubscriptionProductType,
} from "&app/agent-modules/models";
import {
  QuotesAzVoyageCalcQuoteResp,
  TravelerInformation,
  VoyageAssure,
  VoyagePaySummary,
  VoyageSaveBeforePaymentDto,
  VoyageSubscriptionSteperForms,
} from "&app/agent-modules/models/azVoyage.module";
import { Payment } from "&app/agent-modules/agent-sales/models/chap-chap.model";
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
  @Input() quoteID: string;
  paymentmethods = PAYMENT_METHODS;

  minDate = new Date();

  isSubmitedLoading = false;

  constructor(
    private datePipeTransformService: DatePipeTransformService,
    private quoteBuyService: QuoteBuyServiceService,
    private paymentContext: PaymentContext<VoyageSaveBeforePaymentDto>,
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

  formateFormsDataToSubscriptionDto(): VoyageSaveBeforePaymentDto {
    const { travelerInformationForms, formsSummary, paySummaryForms } =
      this.subscriptionSteperForms.value;
    const amount = formatAmount(paySummaryForms.amount);
    const paymentDate = this.formatDate(paySummaryForms.datePaymnt);

    const payment = this.createPaymentObject(
      paySummaryForms,
      amount,
      paymentDate,
    );

    const assure = this.createAssureObject(travelerInformationForms);

    return {
      ProductCode: ProductCode.ASSUR_VOYAGE,
      quoteID: this.quoteID,
      saveQuoteReqObj: this.saveQuoteReqObj,
      buypolicyDocuments: {
        files: [travelerInformationForms.iddocumentNameRecto],
        sign: formsSummary.sign,
      },
      inputVoyageSubscription: {
        email: travelerInformationForms.email ?? "",
        numDevis: this.saveQuoteReqObj.numDevis ?? "",
        codeAgent: paySummaryForms.agencyCode ?? "",
        payment,
        assure,
        effectiveDate: this.formatDate(new Date(formsSummary.effectiveDate)),
        sign: formsSummary.sign,
        subscriptionProductType: SubscriptionProductType.voyageSubscriptionType,
      },
    };
  }

  private formatDate(date: Date): string {
    return this.datePipeTransformService.dateTransfom(date, "dd/MM/YYY");
  }

  private createPaymentObject(
    paySummaryForms: Partial<VoyagePaySummary>,
    amount: number,
    paymentDate: string,
  ): Payment {
    return {
      paymentID: paySummaryForms.reciptId,
      amount,
      date: paymentDate,
      status: "SUCCESS",
      channelCode: paySummaryForms.paymentMethod as PaymentMethodeType,
    };
  }

  private createAssureObject(
    travelerInformationForms: Partial<TravelerInformation>,
  ): VoyageAssure {
    return {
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
  }

  formatToPaymentData() {
    const { travelerInformationForms, paySummaryForms } =
      this.subscriptionSteperForms.value;

    console.log("saveQuoteReqObj ===>", this.saveQuoteReqObj);
    return {
      totamt: paySummaryForms.totalAmount.toString().replace(/\s/g, ""),
      montant: Number(paySummaryForms.amount.toString().replace(/\s/g, "")),
      customerID: this.customerdetails.customerID,
      telephone: paySummaryForms.phnPhoneNo,
      emailpayeur: this.customerdetails.emailId,
      firstname: travelerInformationForms.firstname,
      lastname: travelerInformationForms.lastname,
      productname: paySummaryForms.productName,
      paymentMethodType: getPaymentMethodeType(paySummaryForms.paymentMethod)
        .paymentMethodType,
      operatorfee: paySummaryForms.operatorFee,
      membershipFee: 0,
      quoteId: this.quoteID,
      productType: SubscriptionProductType.voyageSubscriptionType,
      numeroCotation: this.saveQuoteReqObj?.numDevis ?? "",
    };
  }
}
