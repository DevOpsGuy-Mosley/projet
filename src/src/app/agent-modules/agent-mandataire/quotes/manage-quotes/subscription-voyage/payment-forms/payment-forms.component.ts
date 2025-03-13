import { DatePipeTransformService } from "&app/@core/services/datePipe-transform-service";
import { PAYMENT_METHODS } from "&app/@shares/constants";
import {
  QuotesAzVoyageCalcQuoteResp,
  VoyageSubscriptionSteperForms,
} from "&app/agent-modules/models/azVoyage.module";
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

  paymentmethods = PAYMENT_METHODS;

  minDate: Date;

  isSubmitedLoading = false;

  constructor(private datePipeTransformService: DatePipeTransformService) {}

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
    console.log("paySummaryForms", paySummaryForms);
    const subscriptionFormsData = this.subscriptionSteperForms.value;
    console.log("subscriptionFormsData", subscriptionFormsData);
    console.log(
      "formateFormsDataToSubscriptionDto()",
      this.formateFormsDataToSubscriptionDto(),
    );
  }

  formateFormsDataToSubscriptionDto() {
    const { travelerInformationForms, formsSummary, paySummaryForms } =
      this.subscriptionSteperForms.value;

    const payment = {
      paymentID: paySummaryForms.reciptId,
      amount: paySummaryForms.amount.toString().replace(/\s/g, ""),
      date: this.datePipeTransformService.dateTransfom(
        paySummaryForms.datePaymnt,
        "DD/MM/YYY",
      ),
      status: "SUCCESS",
      channelCode: paySummaryForms.paymentMethod,
    };

    const data = {
      saveQuoteReqObj: this.saveQuoteReqObj,
      subscriptionData: {
        buypolicyDocuments: {
          files: travelerInformationForms.iddocumentNameRecto,
          sign: formsSummary.sign,
        },
        payment: payment,
        travelerInfos: travelerInformationForms,
        effectiveDate: this.datePipeTransformService.dateTransfom(
          formsSummary.effectiveDate,
          "DD/MM/YYY",
        ),
      },
    };

    console.log("paySummaryForms data", data);
    return data;
  }
}
