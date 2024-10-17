import { PAYMENT_METHODS } from "&app/@shares/constants";
import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  TrackByFunction,
} from "@angular/core";
import { FormGroup } from "@angular/forms";

@Component({
  selector: "app-subscription-payment-forms",
  templateUrl: "./subscription-payment-forms.component.html",
  styleUrls: ["./subscription-payment-forms.component.scss"],
})
export class SubscriptionPaymentFormsComponent implements OnInit {
  @Input() subscriptionSteperForms: FormGroup;
  @Output() handleSubmited = new EventEmitter<boolean>();
  minDate = new Date();

  paymentmethods = PAYMENT_METHODS;
  isSubmitedLoading = false;

  constructor() {}

  ngOnInit(): void {}

  paymentMethodeTrackBy: TrackByFunction<{ value: string; label: string }> = (
    _,
    payementMethod,
  ) => payementMethod.value;

  get productNameErrors() {
    const field = this.subscriptionSteperForms
      ?.get("paymentForms")
      ?.get("productName");
    if (field?.errors && (field.touched || field.dirty)) {
      return "productFieldRequired";
    }
    return;
  }

  get amountErrors() {
    const field = this.subscriptionSteperForms
      ?.get("paymentForms")
      ?.get("amount");
    if (field?.errors && (field.touched || field.dirty)) {
      return "amountFieldRequired";
    }
    return;
  }

  get totalAmountErrors() {
    const field = this.subscriptionSteperForms
      ?.get("paymentForms")
      ?.get("totalAmount");
    if (field?.errors && (field.touched || field.dirty)) {
      return "totalAmountFieldRequired";
    }
    return;
  }

  get agencyCodeErrors() {
    const field = this.subscriptionSteperForms
      ?.get("paymentForms")
      ?.get("agencyCode");
    if (field?.errors && (field.touched || field.dirty)) {
      return "agentCodeFieldRequired";
    }
    return;
  }

  get datePaymntErrors() {
    const field = this.subscriptionSteperForms
      ?.get("paymentForms")
      ?.get("datePaymnt");
    if (field?.errors && (field.touched || field.dirty)) {
      return "datePaymntFieldRequired";
    }
    return;
  }

  get paymentMethodErrors() {
    const field = this.subscriptionSteperForms
      ?.get("paymentForms")
      ?.get("paymentMethod");
    if (field?.errors && (field.touched || field.dirty)) {
      return "paymentMethodFieldRequired";
    }
    return;
  }

  get phnPhoneNoErrors() {
    const field = this.subscriptionSteperForms
      ?.get("paymentForms")
      ?.get("phnPhoneNo");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "phone_warning_message";
      } else if (field.errors?.["pattern"]) {
        return "allow_only_number_warning";
      } else if (field.errors?.["minlength"]) {
        return "phone_number_warning";
      }
    }
    return;
  }

  handleSaveSubmited() {
    console.log(
      " subscriptionSteperForms?.invalid",
      this.subscriptionSteperForms.invalid,
    );
    console.log(
      " subscriptionSteperForms?.invalid",
      this.subscriptionSteperForms?.errors,
    );
    this.handleSubmited.emit(true);
  }
}
