import { PAYMENT_METHODS } from "&app/@shares/constants";
import { Component, Input, OnInit, TrackByFunction } from "@angular/core";
import { FormGroup } from "@angular/forms";

@Component({
  selector: "app-mrh-subscription-paiement",
  templateUrl: "./mrh-subscription-paiement.component.html",
  styleUrls: ["./mrh-subscription-paiement.component.scss"],
})
export class MrhSubscriptionPaiementComponent implements OnInit {
  @Input() subscriptionSteperForms: FormGroup;

  paymentmethods = PAYMENT_METHODS;

  minDate: Date;

  isSubmitedLoading = false;

  constructor() {}

  paymentMethodeTrackBy: TrackByFunction<{ value: string; label: string }> = (
    _,
    payementMethod,
  ) => payementMethod.value;

  ngOnInit(): void {}

  get productNameErrors() {
    const field = this.subscriptionSteperForms
      ?.get("mrhpaymentForms")
      ?.get("productName");
    if (field?.errors && (field.touched || field.dirty)) {
      return "productFieldRequired";
    }
    return;
  }
}
