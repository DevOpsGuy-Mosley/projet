import { PAYMENT_METHODS } from "&app/@shares/constants";
import { Component, Input, TrackByFunction } from "@angular/core";
import { FormGroup } from "@angular/forms";

@Component({
  selector: "app-payment-forms",
  templateUrl: "./payment-forms.component.html",
  styleUrls: ["./payment-forms.component.scss"],
})
export class PaymentFormsComponent {
  @Input() subscriptionSteperForms: FormGroup;

  paymentmethods = PAYMENT_METHODS;

  minDate: Date;

  isSubmitedLoading = false;

  constructor() {}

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
    console.log(
      "forms values",
      this.subscriptionSteperForms?.get("paySummaryForms").value,
    );
  }
}
