import { TranslationService } from "&app/@core/utils/translation/translation.service";
import { FILES } from "&app/@shares/constants";
import { SubscriptionMoloMoloForms } from "&app/agent-modules/models/molo-molo.module";
import { Component, ViewChild } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MatStepper } from "@angular/material/stepper";

@Component({
  selector: "app-subscription-molo-molo",
  templateUrl: "./subscription-molo-molo.component.html",
  styleUrl: "./subscription-molo-molo.component.scss",
})
export class SubscriptionMoloMoloComponent {
  @ViewChild("stepper") myStepper: MatStepper;
  selectedIndex = 0;

  subscriptionMoloMoloForms: FormGroup<SubscriptionMoloMoloForms>;

  constructor(
    private fb: FormBuilder,
    private translationService: TranslationService,
  ) {
    this.handlesubscriptionSteperFormsForms();
    this.translationService.handleTranslation();
  }

  handleEmailExitFormGoToNext(value: boolean) {
    if (value) {
      setTimeout(() => {
        this.myStepper.selectedIndex = 1;
      }, 1);
    }
  }

  stepperIndexChange(event: number) {
    setTimeout(() => {
      this.myStepper.selectedIndex = event;
    }, 1);
  }

  handlesubscriptionSteperFormsForms() {
    this.subscriptionMoloMoloForms = this.fb.group({
      emailExistForm: this.fb.group({
        email: ["", [Validators.required, Validators.email]],
      }),
      moloMoloInsuredForms: this.fb.group({
        firstname: ["", Validators.required],
        lastname: ["", Validators.required],
        birthdate: ["", Validators.required],
        birthplace: ["", Validators.required],
        phone: [
          "",
          [
            Validators.required,
            Validators.pattern("^[0-9]*$"),
            Validators.minLength(10),
            Validators.maxLength(10),
          ],
        ],

        matrimonialstatus: ["", Validators.required],
        idCardType: ["", Validators.required],
        idNumber: ["", Validators.required],
        gender: ["", Validators.required],
        uploadIdDocument: [FILES, Validators.required],
        address: [""],
        postalAddress: [""],
        accountNumber: [0],
        agentCode: [""],
        profession: [""],
        employer: [""],
        rib: [""],
      }),
      beneficiaryForms: this.fb.group({
        firstnameBeneficiary: [""],
        lastnameBeneficiary: [""],
        birthdateBeneficiary: [""],
        idCardTypeBeneficiary: [""],
        idNumberBeneficiary: [""],
        phoneBeneficiary: [""],
        relationship: [""],
        uploadIdDocumentBeneficiary: [FILES],
      }),
      sommaryForms: this.fb.group({
        email: [""],
        firstname: [""],
        lastname: [""],
        birthdate: [""],
        birthplace: [""],
        phone: [""],

        matrimonialstatus: [""],
        idCardType: [""],
        idNumber: [""],
        gender: [""],
        uploadIdDocument: [FILES],
        address: [""],
        postalAddress: [""],
        accountNumber: [0],
        agentCode: [""],
        profession: [""],
        employer: [""],
        rib: [""],

        firstnameBeneficiary: [""],
        lastnameBeneficiary: [""],
        birthdateBeneficiary: [""],
        idCardTypeBeneficiary: [""],
        idNumberBeneficiary: [""],
        phoneBeneficiary: [""],
        relationship: [""],
        uploadIdDocumentBeneficiary: [FILES],
      }),
    });
  }
}
