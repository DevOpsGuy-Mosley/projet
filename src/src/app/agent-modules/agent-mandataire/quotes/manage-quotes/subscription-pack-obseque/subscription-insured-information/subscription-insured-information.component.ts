import { RELATIONS_SHIP_CODE } from "&app/@shares/constants/molo-molo";
import { SubscriptionPackObsequeForms } from "&app/agent-modules/models/pack-obseque.module";
import { CommonModule } from "@angular/common";
import { Component, EventEmitter, Input, Output } from "@angular/core";
import { FormArray, FormGroup, ReactiveFormsModule } from "@angular/forms";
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
  selector: "app-subscription-insured-information",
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
  templateUrl: "./subscription-insured-information.component.html",
  styleUrl: "./subscription-insured-information.component.scss",
})
export class SubscriptionInsuredInformationComponent {
  @Input()
  subscriptionPackObsequeForms: FormGroup<SubscriptionPackObsequeForms>;
  @Input() insuredPersonsArray: FormArray;
  @Output() addInsuredPerson = new EventEmitter<void>();

  maxDate = new Date();

  insuredRelationships = RELATIONS_SHIP_CODE;

  get insuredPersons(): FormArray {
    return this.subscriptionPackObsequeForms.get(
      "insuredInformationForms.insuredPersons",
    ) as FormArray;
  }

  relationshipControlErrors(index: number) {
    const field = this.insuredPersons.at(index)?.get("relationship");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "insured_relationship_warning_message";
      }
    }
    return undefined;
  }

  insuredFirstnameControlErrors(index: number) {
    const field = this.insuredPersons.at(index)?.get("insuredFirstname");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "firstname_warning_message";
      }
    }
    return undefined;
  }

  insuredLastnameControl(index: number) {
    const field = this.insuredPersons.at(index)?.get("insuredLastname");

    console.log("field", field);
    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "lastname_warning_message";
      }
    }
    return undefined;
  }

  insuredPhoneErrors(index: number) {
    const field = this.insuredPersons.at(index)?.get("insuredPhone");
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

  birthdateControlErrors(index: number) {
    const field = this.insuredPersons.at(index)?.get("insuredBirthDate");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "birth_date_warning";
      }
    }
    return undefined;
  }

  addedForms() {
    this.addInsuredPerson.emit();
  }
}
