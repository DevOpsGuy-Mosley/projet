import { DatePipeTransformService } from "&app/@core/services/datePipe-transform-service";
import { UserService } from "&app/@core/services/user-service";
import { TranslationService } from "&app/@core/utils";
import { CommunCheckedValableAcountModaleComponent } from "&app/@shares/components/commun-checked-valable-acount-modale/commun-checked-valable-acount-modale.component";
import { FILES } from "&app/@shares/constants";
import { PaymentMethodeResponse } from "&app/@shares/models/payment.module";
import { PaymentMethod } from "&app/agent-modules/models/molo-molo.module";
import {
  SubscriberFormsData,
  SubscriptionPackObsequeForms,
} from "&app/agent-modules/models/pack-obseque.module";
import { Component, ViewChild } from "@angular/core";
import { FormArray, FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MatDialog } from "@angular/material/dialog";
import { MatStepper } from "@angular/material/stepper";

@Component({
  selector: "app-subscription-pack-obseque",
  templateUrl: "./subscription-pack-obseque.component.html",
  styleUrl: "./subscription-pack-obseque.component.scss",
})
export class SubscriptionPackObsequeComponent {
  @ViewChild("stepper") myStepper: MatStepper;
  subscriptionPackObsequeForms: FormGroup<SubscriptionPackObsequeForms>;

  isRetrocommissionNumberValid: boolean;
  paymentData: PaymentMethodeResponse;

  insuredPersonsNumber = 2;

  constructor(
    private translationService: TranslationService,
    private fb: FormBuilder,
    private userService: UserService,
    private dialog: MatDialog,
    private datePipeTransformService: DatePipeTransformService,
  ) {
    this.translationService.handleTranslation();

    this.handledSubscriptionPackObsequeForms();
  }

  handleUpdateSummaryForms() {
    setTimeout(() => {
      this.myStepper.selectedIndex = 3;

      const subscriberForms: SubscriberFormsData =
        this.subscriptionPackObsequeForms.get("subscriberForms")?.value;
      const medicalForms = this.subscriptionPackObsequeForms.get(
        "insuredMedicalQuestionnaireForms",
      )?.value;
      const insuredInfoForms = this.subscriptionPackObsequeForms.get(
        "insuredInformationForms",
      )?.value;

      const formatedDate = this.datePipeTransformService.dateTransform(
        subscriberForms.subscriberDateOfBirth as unknown as Date,
        "dd/MM/yyyy",
      );

      const summaryPatch = {
        ...subscriberForms,
        subscriberDateOfBirth: formatedDate,
        ...medicalForms,
        insuredPersons: insuredInfoForms.insuredPersons,
        sign: "",
        agreementTermsUse: false,
      };

      this.subscriptionPackObsequeForms
        .get("summaryForms")
        ?.patchValue(summaryPatch);
    }, 1);

    console.log("Form Values:", this.subscriptionPackObsequeForms.value);
  }

  goToPayment() {
    this.checkedValableAcount();
    setTimeout(() => {
      this.myStepper.selectedIndex = 4;
      this.checkedValableAcount();
    }, 1);
  }

  checkedValableAcount() {
    const { reseauPaiement, numeroPaiement } = this.userService.getUserInfos();

    const isNumeroPaiementValid = numeroPaiement && numeroPaiement !== "N/D";

    const isReseauPaiementValid = reseauPaiement && reseauPaiement !== "N/D";
    this.isRetrocommissionNumberValid =
      isNumeroPaiementValid && isReseauPaiementValid;

    if (!this.isRetrocommissionNumberValid) {
      this.dialog.open(CommunCheckedValableAcountModaleComponent, {
        width: "25%",
        disableClose: true,
      });
    }
  }

  paymentmethodeSelected(methodSelected: PaymentMethodeResponse) {
    this.paymentData = methodSelected;
  }

  onSubmitSubscription() {
    if (this.subscriptionPackObsequeForms.valid) {
      // Handle valid form submission
      console.log(
        "Form Submitted Successfully:",
        this.subscriptionPackObsequeForms.value,
      );
    } else {
      // Handle invalid form submission
      console.log(
        "Form Submission Failed:",
        this.subscriptionPackObsequeForms.errors,
      );
    }
  }

  createInsuredPersonGroup(): FormGroup {
    return this.fb.group({
      relationship: ["", Validators.required],
      insuredFirstname: ["", Validators.required],
      insuredLastname: ["", Validators.required],
      insuredPhone: [
        "",
        [
          Validators.required,
          Validators.pattern(/^[0-9]+$/),
          Validators.minLength(8),
        ],
      ],
      insuredBirthDate: ["", Validators.required],
    });
  }

  get insuredPersonsArray(): FormArray {
    return this.subscriptionPackObsequeForms.get(
      "insuredInformationForms.insuredPersons",
    ) as FormArray;
  }

  addInsuredPerson() {
    this.insuredPersonsArray.push(this.createInsuredPersonGroup());
  }

  createMultipleInsuredPersons() {
    const insuredPersonsArray = [];
    for (let i = 0; i < this.insuredPersonsNumber; i++) {
      insuredPersonsArray.push(this.createInsuredPersonGroup());
    }
    return insuredPersonsArray;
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

      insuredInformationForms: this.fb.group({
        insuredPersons: this.fb.array(this.createMultipleInsuredPersons()),
      }),
      insuredMedicalQuestionnaireForms: this.fb.group({
        insuredSizes: [0, [Validators.required, Validators.min(1)]], // 0 is invalid
        insuredWeight: [0, [Validators.required, Validators.min(1)]], // 0 is invalid
        hasHeartHistory: ["", Validators.required],
        hasSeriousIllnesses: ["", Validators.required],
        seriousIllnesses: [""],
        hasDiabetes: ["", Validators.required],
        diabetesDisease: [""],
        hasBronchopulmonaryDisease: ["", Validators.required],
        bronchopulmonaryDisease: [""],
        hasBloodDisease: ["", Validators.required],
        bloodDisease: [""],
        hasHepatitis: ["", Validators.required],
        hepatitis: [""],
        hasAllergiesAndAsthme: ["", Validators.required],
        hasHeartProblems: ["", Validators.required],
        heartProblems: [""],
        hasGynecologicalDiseases: ["", Validators.required],
        hasMetabolicDiseases: ["", Validators.required],
        sincereResponse: [false, Validators.required],
      }),
      summaryForms: this.fb.group({
        insuredSizes: [0, [Validators.min(1)]], // 0 is invalid
        insuredWeight: [0, [Validators.min(1)]], // 0 is invalid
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
        insuredPersons: this.fb.array(this.createMultipleInsuredPersons()),
        sign: [""],
        agreementTermsUse: [false, Validators.required],
      }),
      paymentForms: this.fb.group({
        totalAmountPayable: [0, [Validators.required, Validators.min(1)]], // 0 is invalid
        paymentPhone: [
          "",
          [
            Validators.required,
            Validators.pattern("^[0-9]*$"),
            Validators.minLength(10),
            Validators.maxLength(10),
          ],
        ],
        paymentMethod: [PaymentMethod.UNKNOWN],
      }),
    });
  }
}
