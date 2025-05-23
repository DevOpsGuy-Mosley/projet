import { FormateNumbeService } from "&app/@core/services/formte-number.service";
import {
  PaymentMethod,
  SubscriptionMoloMoloForms,
} from "&app/agent-modules/models/molo-molo.module";
import { Component, Input } from "@angular/core";
import { FormGroup, FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { TranslateModule } from "@ngx-translate/core";
import { MatChipsModule } from "@angular/material/chips";
import { CommonModule } from "@angular/common";
import { MatStepperModule } from "@angular/material/stepper";
import { MatButtonModule } from "@angular/material/button";
import { MatInputModule } from "@angular/material/input";
import { MobilePaymentMethodViewsComponent } from "../../../../../../@shares/components/mobile-payment-method-views/mobile-payment-method-views.component";
import { PaymentMethodeResponse } from "&app/@shares/models/payment.module";

@Component({
  selector: "app-molo-molo-payment-forms",
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    TranslateModule,
    MatChipsModule,
    MatStepperModule,
    MatButtonModule,
    MobilePaymentMethodViewsComponent,
  ],
  templateUrl: "./molo-molo-payment-forms.component.html",
  styleUrl: "./molo-molo-payment-forms.component.scss",
})
export class MoloMoloPaymentFormsComponent {
  @Input() subscriptionMoloMoloForms: FormGroup<SubscriptionMoloMoloForms>;
  isValideNumber: any;
  phoneNumber: any;
  isRetrocommissionNumberValid: any;

  isOrangeSelected = false;
  isMtnSelected = false;
  isWaveSelected = false;
  isMoovSelected = false;

  constructor(public formateNumbeService: FormateNumbeService) {}

  onSelectedMobilePaiementMethod(value: string) {
    this.isOrangeSelected = value === PaymentMethod.ORANGE;
    this.isMtnSelected = value === PaymentMethod.MTN;
    this.isWaveSelected = value === PaymentMethod.WAVE;
    this.isMoovSelected = value === PaymentMethod.MOOV;
  }

  get phoneNoFormControlErrors() {
    const field = this.subscriptionMoloMoloForms
      ?.get("moloPaymentForms")
      ?.get("paymentPhoneNumber");
    console.log("paymentPhoneNumber field", field);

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

  paymentmethodeSelected(methodSelected: PaymentMethodeResponse) {
    console.log("methodSelected", methodSelected);
  }

  onSubmit() {
    const subscriptionMoloMoloFormsData = this.subscriptionMoloMoloForms.value;
    console.log("subscriptionMoloMoloFormsData", subscriptionMoloMoloFormsData);
  }
}
