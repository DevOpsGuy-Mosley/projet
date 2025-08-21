import { SubscriptionPackObsequeForms } from "&app/agent-modules/models/pack-obseque.module";
import { CommonModule } from "@angular/common";
import { Component, EventEmitter, Input, Output } from "@angular/core";
import { FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { MatChipsModule } from "@angular/material/chips";
import { MatOptionModule } from "@angular/material/core";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatRadioModule } from "@angular/material/radio";
import { MatSelectModule } from "@angular/material/select";
import { TranslateModule } from "@ngx-translate/core";

@Component({
  selector: "app-insured-medical-questionnaire",
  standalone: true,
  imports: [
    ReactiveFormsModule,
    TranslateModule,
    MatFormFieldModule,
    MatInputModule,
    MatRadioModule,
    MatChipsModule,
    CommonModule,
    MatSelectModule,
    MatOptionModule,
    MatCheckboxModule,
  ],
  templateUrl: "./insured-medical-questionnaire.component.html",
  styleUrl: "./insured-medical-questionnaire.component.scss",
})
export class InsuredMedicalQuestionnaireComponent {
  @Input()
  subscriptionPackObsequeForms: FormGroup<SubscriptionPackObsequeForms>;

  @Output() handleUpdateSummaryForms = new EventEmitter<void>();

  selectedhasHeartHistory: string;
  selectedseriousIllnesses: string;
  selectedDiabetesDisease: string;
  selectedBronchopulmonaryDisease: string;
  selectedBloodDisease: string;
  selectedHepatitis: string;
  hasAllergiesAndAsthme: string;
  selectedHeartProblems: string;
  hasGynecologicalDiseases: string;
  hasMetabolicDiseases: string;

  get insuredSizesErrors() {
    const field = this.subscriptionPackObsequeForms
      ?.get("insuredMedicalQuestionnaireForms")
      ?.get("insuredSizes");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "size_warning_message";
      }
    }
    return undefined;
  }

  get insuredWeightErrors() {
    const field = this.subscriptionPackObsequeForms
      ?.get("insuredMedicalQuestionnaireForms")
      ?.get("insuredWeight");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "weight_warning_message";
      }
    }
    return undefined;
  }

  get seriousIllnessesControlErrors() {
    const field = this.subscriptionPackObsequeForms
      ?.get("insuredMedicalQuestionnaireForms")
      ?.get("seriousIllnesses");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "diseases_warning_message";
      }
    }
    return undefined;
  }
  get diabetesDiseaseControlErrors() {
    const field = this.subscriptionPackObsequeForms
      ?.get("insuredMedicalQuestionnaireForms")
      ?.get("diabetesDisease");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "diseases_warning_message";
      }
    }
    return undefined;
  }
  get bronchopulmonaryDiseaseControlErrors() {
    const field = this.subscriptionPackObsequeForms
      ?.get("insuredMedicalQuestionnaireForms")
      ?.get("bronchopulmonaryDisease");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "diseases_warning_message";
      }
    }
    return undefined;
  }
  get bloodDiseaseControlErrors() {
    const field = this.subscriptionPackObsequeForms
      ?.get("insuredMedicalQuestionnaireForms")
      ?.get("bloodDisease");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "diseases_warning_message";
      }
    }
    return undefined;
  }
  get hepatitisControlErrors() {
    const field = this.subscriptionPackObsequeForms
      ?.get("insuredMedicalQuestionnaireForms")
      ?.get("hepatitis");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "diseases_warning_message";
      }
    }
    return undefined;
  }
  get heartProblemsControlErrors() {
    const field = this.subscriptionPackObsequeForms
      ?.get("insuredMedicalQuestionnaireForms")
      ?.get("heartProblems");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "diseases_warning_message";
      }
    }
    return undefined;
  }

  onOptionSelected(value: string) {
    this.selectedhasHeartHistory = value;
  }

  onseriousIllnessesOptionSelected(value: string) {
    this.selectedseriousIllnesses = value;

    const control = this.subscriptionPackObsequeForms
      .get("insuredMedicalQuestionnaireForms")
      .get("seriousIllnesses");

    if (value === "YES") {
      control.setValidators([Validators.required]);
      control.updateValueAndValidity();
    } else {
      control.reset();
      control.clearValidators();
      control.updateValueAndValidity();
    }
  }
  onDiabetesDiseaseOptionSelected(value: string) {
    this.selectedDiabetesDisease = value;

    const control = this.subscriptionPackObsequeForms
      .get("insuredMedicalQuestionnaireForms")
      .get("diabetesDisease");
    if (value === "YES") {
      control.setValidators([Validators.required]);
      control.updateValueAndValidity();
    } else {
      control.reset();
      control.clearValidators();
      control.updateValueAndValidity();
    }
  }

  onBronchopulmonaryDiseaseOptionSelected(value: string) {
    this.selectedBronchopulmonaryDisease = value;
    const control = this.subscriptionPackObsequeForms
      .get("insuredMedicalQuestionnaireForms")
      .get("bronchopulmonaryDisease");
    if (value === "YES") {
      control.setValidators([Validators.required]);
      control.updateValueAndValidity();
    } else {
      control.reset();
      control.clearValidators();
      control.updateValueAndValidity();
    }
  }

  onBloodDiseaseOptionSelected(value: string) {
    this.selectedBloodDisease = value;
    const control = this.subscriptionPackObsequeForms
      .get("insuredMedicalQuestionnaireForms")
      .get("bloodDisease");
    if (value === "YES") {
      control.setValidators([Validators.required]);
      control.updateValueAndValidity();
    } else {
      control.reset();
      control.clearValidators();
      control.updateValueAndValidity();
    }
  }

  onselectedHepatitisOptionSelected(value: string) {
    this.selectedHepatitis = value;

    const control = this.subscriptionPackObsequeForms
      .get("insuredMedicalQuestionnaireForms")
      .get("hepatitis");
    if (value === "YES") {
      control.setValidators([Validators.required]);
      control.updateValueAndValidity();
    } else {
      control.reset();
      control.clearValidators();
      control.updateValueAndValidity();
    }
  }

  onHasAllergiesAndAsthmeOptionSelected(value: string) {
    this.hasAllergiesAndAsthme = value;
  }

  onHasGynecologicalDiseasesOptionSelected(value: string) {
    this.hasGynecologicalDiseases = value;
  }
  onHasMetabolicDiseasesOptionSelected(value: string) {
    this.hasMetabolicDiseases = value;
  }
  onHeartProblemsOptionSelected(value: string) {
    this.selectedHeartProblems = value;

    const control = this.subscriptionPackObsequeForms
      .get("insuredMedicalQuestionnaireForms")
      .get("heartProblems");
    if (value === "YES") {
      control.setValidators([Validators.required]);
      control.updateValueAndValidity();
    } else {
      control.reset();
      control.clearValidators();

      control.updateValueAndValidity();
    }
  }

  handleGotToNext() {
    console.log("Navigating to the next step");
    this.handleUpdateSummaryForms.emit();
  }
}
