import { PAYMENT_METHODS } from "&app/@shares/constants";
import { CommonModule } from "@angular/common";
import { Component, Input } from "@angular/core";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatOptionModule } from "@angular/material/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import { TranslateModule } from "@ngx-translate/core";

@Component({
  selector: "app-payment-sycapay-forms",
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatInputModule,
    MatFormFieldModule,
    TranslateModule,
    MatDatepickerModule,
    MatOptionModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: "./payment-sycapay-forms.component.html",
  styleUrl: "./payment-sycapay-forms.component.scss",
})
export class PaymentSycapayFormsComponent {
  @Input() autoSubscriptionForms: FormGroup;
  isSubmitedLoading = false;

  minDate = new Date();

  paymentmethods = PAYMENT_METHODS;

  get phoneNoFormControlErrors() {
    const field = this.autoSubscriptionForms
      ?.get("paymentBySycapayForms")
      ?.get("phoneNo");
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

  onSaveSubmited() {
    const formData = this.autoSubscriptionForms.value;
    console.log("formData", formData);
  }
}
