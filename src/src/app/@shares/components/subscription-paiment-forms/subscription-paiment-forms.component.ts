import { FormateNumbeService } from "&app/@core/services/formte-number.service";
import { Component, EventEmitter, Input, Output } from "@angular/core";
import {
  AbstractControl,
  FormGroup,
  ReactiveFormsModule,
} from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { TranslateModule } from "@ngx-translate/core";
import { MobilePaymentMethodViewsComponent } from "../mobile-payment-method-views/mobile-payment-method-views.component";
import { PaymentMethodeResponse } from "&app/@shares/models/payment.module";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-subscription-paiment-forms",
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    TranslateModule,
    MobilePaymentMethodViewsComponent,
  ],
  templateUrl: "./subscription-paiment-forms.component.html",
  styleUrl: "./subscription-paiment-forms.component.scss",
})
export class SubscriptionPaimentFormsComponent<
  T extends { [K in keyof T]: AbstractControl<unknown, unknown> },
> {
  @Input() subscriptionForms: FormGroup<T>;
  @Output() paymentmethodeSelected: EventEmitter<PaymentMethodeResponse> =
    new EventEmitter();

  @Output() submitSubmitSubscription: EventEmitter<void> = new EventEmitter();

  @Input() isRetrocommissionNumberValid: boolean;

  isValideNumber: boolean;
  isMethodeSelected: boolean;
  isOrangeSelected = false;
  isMtnSelected = false;
  isWaveSelected = false;
  isMoovSelected = false;
  isValidPhoneNumber = false;
  totalAmount: number = 80000;

  feeItems = [
    { label: "contribution_amount", amount: 50000 },
    { label: "membershipMolo_molo_fees", amount: 3000 },
    { label: "operator_fees", amount: 500 },
  ];

  constructor(private formateNumbeService: FormateNumbeService) {}

  handleFormateCurrentNumber(amount: number) {
    console.log("amount to format", amount);
    return this.formateNumbeService.handleFormateCurrentNumber(amount);
  }

  handlePaymentMethodeSelected(methodSelected: PaymentMethodeResponse) {
    console.log("methodSelected", methodSelected);
    this.paymentmethodeSelected.emit(methodSelected);
  }

  get phoneNoFormControlErrors() {
    const field = this.subscriptionForms
      ?.get("paymentForms")
      ?.get("paymentPhone");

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

  onSubmit() {
    const formData = this.subscriptionForms.value;
    console.log("formData ===>>", formData);
    this.submitSubmitSubscription.emit();
  }
}
