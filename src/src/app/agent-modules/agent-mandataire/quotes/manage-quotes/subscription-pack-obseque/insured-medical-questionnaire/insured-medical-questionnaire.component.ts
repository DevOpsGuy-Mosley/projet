import { SubscriptionPackObsequeForms } from "&app/agent-modules/models/pack-obseque.module";
import { CommonModule } from "@angular/common";
import { Component, EventEmitter, Input, Output } from "@angular/core";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { MatChipsModule } from "@angular/material/chips";
import { MatOptionModule } from "@angular/material/core";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatRadioModule } from "@angular/material/radio";
import { MatSelectModule } from "@angular/material/select";
import { MatStepperModule } from "@angular/material/stepper";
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
    MatStepperModule,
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
    console.log("value", value);
  }

  onseriousIllnessesOptionSelected(value: string) {
    this.selectedseriousIllnesses = value;
    console.log("value", value);
  }
  onDiabetesDiseaseOptionSelected(value: string) {
    this.selectedDiabetesDisease = value;
    console.log("value", value);
  }
  onBronchopulmonaryDiseaseOptionSelected(value: string) {
    this.selectedBronchopulmonaryDisease = value;
    console.log("value", value);
  }
  onBloodDiseaseOptionSelected(value: string) {
    this.selectedBloodDisease = value;
    console.log("value", value);
  }
  onselectedHepatitisOptionSelected(value: string) {
    this.selectedHepatitis = value;
    console.log("value", value);
  }

  onHasAllergiesAndAsthmeOptionSelected(value: string) {
    this.hasAllergiesAndAsthme = value;
    console.log("value", value);
  }

  onHasGynecologicalDiseasesOptionSelected(value: string) {
    this.hasGynecologicalDiseases = value;
    console.log("value", value);
  }
  onHasMetabolicDiseasesOptionSelected(value: string) {
    this.hasMetabolicDiseases = value;
    console.log("value", value);
  }
  onHeartProblemsOptionSelected(value: string) {
    this.selectedHeartProblems = value;
    console.log("value", value);
  }

  handleGotToNext() {
    console.log("Navigating to the next step");
    this.handleUpdateSummaryForms.emit();
  }
}
