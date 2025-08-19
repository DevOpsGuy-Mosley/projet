import { TranslationService } from "&app/@core/utils";
import { FILES } from "&app/@shares/constants";
import { SubscriptionPackObsequeForms } from "&app/agent-modules/models/pack-obseque.module";
import { Component } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";

@Component({
  selector: "app-subscription-pack-obseque",
  templateUrl: "./subscription-pack-obseque.component.html",
  styleUrl: "./subscription-pack-obseque.component.scss",
})
export class SubscriptionPackObsequeComponent {
  subscriptionPackObsequeForms: FormGroup<SubscriptionPackObsequeForms>;

  constructor(
    private translationService: TranslationService,
    private fb: FormBuilder,
  ) {
    this.translationService.handleTranslation();

    this.handledSubscriptionPackObsequeForms();
  }

  handleUpdateSummaryForms() {
    this.subscriptionPackObsequeForms.get("sommaryForms")?.patchValue({
      identityDocType:
        this.subscriptionPackObsequeForms.get("subscriberForms")?.value
          .identityDocType,
      identityDoc:
        this.subscriptionPackObsequeForms.get("subscriberForms")?.value
          .identityDoc,
      subscriberFullname:
        this.subscriptionPackObsequeForms.get("subscriberForms")?.value
          .subscriberFullname,
      subscriberPhone:
        this.subscriptionPackObsequeForms.get("subscriberForms")?.value
          .subscriberPhone,
      subscriberEmail:
        this.subscriptionPackObsequeForms.get("subscriberForms")?.value
          .subscriberEmail,
      subscriberPartNumber:
        this.subscriptionPackObsequeForms.get("subscriberForms")?.value
          .subscriberPartNumber,
      subscriberDateOfBirth:
        this.subscriptionPackObsequeForms.get("subscriberForms")?.value
          .subscriberDateOfBirth,
      subscriberProfesion:
        this.subscriptionPackObsequeForms.get("subscriberForms")?.value
          .subscriberProfesion,
      insuredSizes: this.subscriptionPackObsequeForms.get(
        "insuredMedicalQuestionnaireForms",
      )?.value.insuredSizes,
      insuredWeight: this.subscriptionPackObsequeForms.get(
        "insuredMedicalQuestionnaireForms",
      )?.value.insuredWeight,
      hasHeartHistory: this.subscriptionPackObsequeForms.get(
        "insuredMedicalQuestionnaireForms",
      )?.value.hasHeartHistory,
      hasSeriousIllnesses: this.subscriptionPackObsequeForms.get(
        "insuredMedicalQuestionnaireForms",
      )?.value.hasSeriousIllnesses,
      seriousIllnesses: this.subscriptionPackObsequeForms.get(
        "insuredMedicalQuestionnaireForms",
      )?.value.seriousIllnesses,
      hasDiabetes: this.subscriptionPackObsequeForms.get(
        "insuredMedicalQuestionnaireForms",
      )?.value.hasDiabetes,
      diabetesDisease: this.subscriptionPackObsequeForms.get(
        "insuredMedicalQuestionnaireForms",
      )?.value.diabetesDisease,
      hasBronchopulmonaryDisease: this.subscriptionPackObsequeForms.get(
        "insuredMedicalQuestionnaireForms",
      )?.value.hasBronchopulmonaryDisease,
      bronchopulmonaryDisease: this.subscriptionPackObsequeForms.get(
        "insuredMedicalQuestionnaireForms",
      )?.value.bronchopulmonaryDisease,
      hasBloodDisease: this.subscriptionPackObsequeForms.get(
        "insuredMedicalQuestionnaireForms",
      )?.value.hasBloodDisease,
      bloodDisease: this.subscriptionPackObsequeForms.get(
        "insuredMedicalQuestionnaireForms",
      )?.value.bloodDisease,
      hasHepatitis: this.subscriptionPackObsequeForms.get(
        "insuredMedicalQuestionnaireForms",
      )?.value.hasHepatitis,
      hepatitis: this.subscriptionPackObsequeForms.get(
        "insuredMedicalQuestionnaireForms",
      )?.value.hepatitis,
      hasAllergiesAndAsthme: this.subscriptionPackObsequeForms.get(
        "insuredMedicalQuestionnaireForms",
      )?.value.hasAllergiesAndAsthme,
      hasHeartProblems: this.subscriptionPackObsequeForms.get(
        "insuredMedicalQuestionnaireForms",
      )?.value.hasHeartProblems,
      heartProblems: this.subscriptionPackObsequeForms.get(
        "insuredMedicalQuestionnaireForms",
      )?.value.heartProblems,
      hasGynecologicalDiseases: this.subscriptionPackObsequeForms.get(
        "insuredMedicalQuestionnaireForms",
      )?.value.hasGynecologicalDiseases,
      hasMetabolicDiseases: this.subscriptionPackObsequeForms.get(
        "insuredMedicalQuestionnaireForms",
      )?.value.hasMetabolicDiseases,
      sincereResponse: this.subscriptionPackObsequeForms.get(
        "insuredMedicalQuestionnaireForms",
      )?.value.sincereResponse,
    });

    console.log("Form Values:", this.subscriptionPackObsequeForms.value);
  }

  handledSubscriptionPackObsequeForms() {
    this.subscriptionPackObsequeForms = this.fb.group({
      subscriberForms: this.fb.group({
        identityDocType: ["", Validators.required],
        identityDoc: [FILES, Validators.required],
        subscriberFullname: ["", Validators.required],
        subscriberPhone: [
          "",
          [
            Validators.required,
            Validators.pattern("^[0-9]*$"),
            Validators.minLength(10),
            Validators.maxLength(10),
          ],
        ],
        subscriberEmail: ["", [Validators.required, Validators.email]],
        subscriberPartNumber: ["", Validators.required],
        subscriberDateOfBirth: ["", Validators.required],
        subscriberProfesion: ["", Validators.required],
      }),
      insuredMedicalQuestionnaireForms: this.fb.group({
        insuredSizes: [0, Validators.required],
        insuredWeight: [0, Validators.required],
        hasHeartHistory: ["", Validators.required],
        hasSeriousIllnesses: ["", Validators.required],
        seriousIllnesses: ["", Validators.required],
        hasDiabetes: ["", Validators.required],
        diabetesDisease: ["", Validators.required],
        hasBronchopulmonaryDisease: ["", Validators.required],
        bronchopulmonaryDisease: ["", Validators.required],
        hasBloodDisease: ["", Validators.required],
        bloodDisease: ["", Validators.required],
        hasHepatitis: ["", Validators.required],
        hepatitis: ["", Validators.required],
        hasAllergiesAndAsthme: ["", Validators.required],
        hasHeartProblems: ["", Validators.required],
        heartProblems: ["", Validators.required],
        hasGynecologicalDiseases: ["", Validators.required],
        hasMetabolicDiseases: ["", Validators.required],
        sincereResponse: [false, Validators.required],
      }),
      sommaryForms: this.fb.group({
        insuredSizes: [0],
        insuredWeight: [0],
        hasHeartHistory: [""],
        hasSeriousIllnesses: [""],
        seriousIllnesses: [""],
        hasDiabetes: [""],
        diabetesDisease: [""],
        hasBronchopulmonaryDisease: [""],
        bronchopulmonaryDisease: [""],
        hasBloodDisease: [""],
        bloodDisease: [""],
        hasHepatitis: [""],
        hepatitis: [""],
        hasAllergiesAndAsthme: [""],
        hasHeartProblems: [""],
        heartProblems: [""],
        hasGynecologicalDiseases: [""],
        hasMetabolicDiseases: [""],
        sincereResponse: [false],
        identityDocType: [""],
        identityDoc: [FILES],
        subscriberFullname: [""],
        subscriberPhone: [""],
        subscriberEmail: [""],
        subscriberPartNumber: [""],
        subscriberDateOfBirth: [""],
        subscriberProfesion: [""],
      }),
    });
  }
}
