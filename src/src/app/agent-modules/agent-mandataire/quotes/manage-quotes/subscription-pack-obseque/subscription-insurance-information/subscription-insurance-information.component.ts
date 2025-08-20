import { RELATIONS_SHIP_CODE } from "&app/@shares/constants/molo-molo";
import { SubscriptionPackObsequeForms } from "&app/agent-modules/models/pack-obseque.module";
import { CommonModule } from "@angular/common";
import { Component, Input } from "@angular/core";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatCardModule } from "@angular/material/card";
import { MatOptionModule } from "@angular/material/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import { MatStepperModule } from "@angular/material/stepper";
import { TranslateModule } from "@ngx-translate/core";

@Component({
  selector: "app-subscription-insurance-information",
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatCardModule,
    MatOptionModule,
    MatSelectModule,
    MatDatepickerModule,
    TranslateModule,
    MatStepperModule,
    MatButtonModule,
  ],
  templateUrl: "./subscription-insurance-information.component.html",
  styleUrl: "./subscription-insurance-information.component.scss",
})
export class SubscriptionInsuranceInformationComponent {
  @Input()
  subscriptionPackObsequeForms: FormGroup<SubscriptionPackObsequeForms>;

  maxDate = new Date();

  insuredRelationships = RELATIONS_SHIP_CODE;

  get relationshipControlErrors() {
    const field = this.subscriptionPackObsequeForms
      ?.get("insuranceInformationForms")
      ?.get("relationship");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "insured_relationship_warning_message";
      }
    }
    return undefined;
  }

  get insuredFirstnameControlErrors() {
    const field = this.subscriptionPackObsequeForms
      ?.get("insuranceInformationForms")
      ?.get("insuredFirstname");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "firstname_warning_message";
      }
    }
    return undefined;
  }
  get insuredLastnameControlErrors() {
    const field = this.subscriptionPackObsequeForms
      ?.get("insuranceInformationForms")
      ?.get("insuredLastname");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "lastname_warning_message";
      }
    }
    return undefined;
  }

  get insuredPhoneErrors() {
    const field = this.subscriptionPackObsequeForms
      ?.get("insuranceInformationForms")
      ?.get("insuredPhone");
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

  get birthdateControlErrors() {
    const field = this.subscriptionPackObsequeForms
      ?.get("insuranceInformationForms")
      ?.get("insuredBirthDate");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "birth_date_warning";
      }
    }
    return undefined;
  }
}
