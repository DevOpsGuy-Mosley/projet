import { Component, Input } from "@angular/core";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";
import { AutoSubscriptionSteperForms } from "../../models/chap-chap-auto.modules";
import { TranslateModule } from "@ngx-translate/core";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { CommonModule } from "@angular/common";
import { MatAutocompleteModule } from "@angular/material/autocomplete";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MobilePaymentMethodViewsComponent } from "../../../../@shares/components/mobile-payment-method-views/mobile-payment-method-views.component";
import { PaymentMethodeResponse } from "&app/@shares/models/payment.module";
import { MatButtonModule } from "@angular/material/button";
import { MatDialog } from "@angular/material/dialog";
import { PaymentProcessModalesComponent } from "&app/@shares/components/payment-process-modales/payment-process-modales.component";
import { SUBSCRIPTION_PRODUCT_TYPE } from "&app/agent-modules/models";
import { MatStepperModule } from "@angular/material/stepper";

@Component({
  selector: "app-auto-chap-chap-payment-forms",
  standalone: true,
  imports: [
    CommonModule,
    TranslateModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatAutocompleteModule,
    MatDatepickerModule,
    MatButtonModule,
    MatStepperModule,
    MobilePaymentMethodViewsComponent,
  ],
  templateUrl: "./auto-chap-chap-payment-forms.component.html",
  styleUrl: "./auto-chap-chap-payment-forms.component.scss",
})
export class AutoChapChapPaymentFormsComponent {
  @Input() subscriptionChapChapForms: FormGroup<AutoSubscriptionSteperForms>;

  paymentData: PaymentMethodeResponse;
  isValideNumber = false;
  isMethodeSelected = false;
  isOrangeSelected = false;
  isMtnSelected = false;
  isWaveSelected = false;
  isMoovSelected = false;

  constructor(private readonly dialog: MatDialog) {}

  get paymentTelephoneNumberErrors() {
    const field = this.subscriptionChapChapForms
      ?.get("paymentForms")
      ?.get("paymentTelephoneNumber");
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
    this.paymentData = methodSelected;
    this.isValideNumber = methodSelected.isValidPhoneNumber;

    this.isOrangeSelected = methodSelected.isOrange;
    this.isMtnSelected = methodSelected.isMtn;
    this.isWaveSelected = methodSelected.isWave;
    this.isMoovSelected = methodSelected.isMoov;
    this.isMethodeSelected = true;

    let selectedMethod: string | undefined;
    if (methodSelected.isOrange) {
      selectedMethod = "ORANGE";
    } else if (methodSelected.isMtn) {
      selectedMethod = "MTN";
    } else if (methodSelected.isWave) {
      selectedMethod = "WAVE";
    } else if (methodSelected.isMoov) {
      selectedMethod = "MOOV";
    }

    if (selectedMethod) {
      this.subscriptionChapChapForms
        .get("paymentForms")
        ?.get("paymentMethod")
        ?.setValue(selectedMethod);
    }
  }

  onSubmitToBuy() {
    const formData = this.subscriptionChapChapForms.value;
    console.log("formData ===>>", formData);
    this.handleDialogOpened();
  }

  handleDialogOpened() {
    const formValues = this.subscriptionChapChapForms.value;

    const paymentProcessData = {
      paymentNumber: formValues.paymentForms.paymentTelephoneNumber,
      fullName: `${formValues.ownerInformationForm.firstname} ${formValues.ownerInformationForm.firstname}`,
      premiumTotalPayer: 8000,
      numeroCotation: "DNSC0012458",
      response: {
        orderID: "250.638863744822254721",
        ussdOrange: "*144*1*1*250.638863744822254721#",
        ussdMtn: "*165*1*1*250.638863744822254721#",
      },
      productType: SUBSCRIPTION_PRODUCT_TYPE.CHAP_CHAP_AUTO,
      paymentmethodeData: this.paymentData,
    };

    this.dialog.open(PaymentProcessModalesComponent, {
      data: paymentProcessData,
      width: "35%",
      disableClose: true,
    });
  }
}
