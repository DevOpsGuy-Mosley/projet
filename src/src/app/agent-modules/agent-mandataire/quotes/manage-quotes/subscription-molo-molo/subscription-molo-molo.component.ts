import { DatePipeTransformService } from "&app/@core/services/datePipe-transform-service";
import { formatDate } from "&app/@core/utils/format-date";
import { TranslationService } from "&app/@core/utils/translation/translation.service";
import { FILES } from "&app/@shares/constants";
import {
  BENEFICIARY_TYPE_LABELS,
  GENDER_LABELS,
  ID_CARD_TYPE_LABELS,
  MATRIMONIAL_STATUS_LABELS,
} from "&app/@shares/constants/molo-molo";
import {
  BeneficiaryFormGroup,
  PaymentMethod,
  SommaryFormsData,
  SubscriptionMoloMoloForms,
} from "&app/agent-modules/models/molo-molo.module";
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
  isEmailExit = false;

  subscriptionMoloMoloForms: FormGroup<SubscriptionMoloMoloForms>;
  isOtherToSpecify = false;
  constructor(
    private fb: FormBuilder,
    private translationService: TranslationService,
    private datePipeTransformService: DatePipeTransformService,
  ) {
    this.handlesubscriptionSteperFormsForms();
    this.translationService.handleTranslation();
  }

  handleEmailExitFormGoToNext(value: boolean) {
    this.isEmailExit = value;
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

  gethandleTranslateMessage(value: string): string {
    let tiletTranslate = "";
    this.translationService
      .handleTranslateMessage(value)
      .subscribe((message) => {
        tiletTranslate = message;
      });
    return tiletTranslate;
  }

  handleBeneficiaryTypeMap(beneficiaryType: string): string {
    return BENEFICIARY_TYPE_LABELS[beneficiaryType] ?? "";
  }

  handleMatrimonialstatusMap(matrimonialstatus: string): string {
    return MATRIMONIAL_STATUS_LABELS[matrimonialstatus] ?? "";
  }

  handleGenderMap(gender: string): string {
    return GENDER_LABELS[gender] ?? "";
  }

  handleIdCardTypeMap(gender: string): string {
    return ID_CARD_TYPE_LABELS[gender] ?? "";
  }

  handleSetSommaryFormsValues(event: boolean) {
    if (event) {
      const { emailExistForm, moloMoloInsuredForms, beneficiaryForms } =
        this.subscriptionMoloMoloForms.value;

      this.isOtherToSpecify =
        beneficiaryForms.beneficiaryType === "OtherToSpecify";

      const beneficiaryTypeLabel = this.handleBeneficiaryTypeMap(
        beneficiaryForms.beneficiaryType,
      );

      const matrimonialstatusLabel = this.handleMatrimonialstatusMap(
        moloMoloInsuredForms.matrimonialstatus,
      );
      const genderLabel = this.handleGenderMap(moloMoloInsuredForms.gender);
      const idCardTypeLabel = this.handleIdCardTypeMap(
        moloMoloInsuredForms.idCardType,
      );

      const birthdate = formatDate(
        this.datePipeTransformService,
        moloMoloInsuredForms.birthdate as unknown as Date,
      );

      // const birthdateBeneficiary = formatDate(
      //   this.datePipeTransformService,
      //   beneficiaryForms.birthdateBeneficiary as unknown as Date,
      // );

      const beneficiaryType =
        this.gethandleTranslateMessage(beneficiaryTypeLabel);

      const matrimonialstatus = this.gethandleTranslateMessage(
        matrimonialstatusLabel,
      );
      const gender = this.gethandleTranslateMessage(genderLabel);
      const idCardType = this.gethandleTranslateMessage(idCardTypeLabel);

      const patchValues = {
        // Email
        email: emailExistForm?.email ?? "",

        // Insured person
        ...moloMoloInsuredForms,
        birthdate,
        matrimonialstatus,
        gender,
        idCardType,

        // Beneficiary
        ...beneficiaryForms,
        beneficiaryType,
        // birthdateBeneficiary,
      };

      this.subscriptionMoloMoloForms
        .get("sommaryForms")
        ?.patchValue(patchValues as SommaryFormsData);
    }
  }

  createOneBeneficiaryGroup(): BeneficiaryFormGroup {
    return this.fb.group({
      firstnameBeneficiary: [""],
      lastnameBeneficiary: [""],
      birthdateBeneficiary: [""],
      idCardTypeBeneficiary: [""],
      idNumberBeneficiary: [""],
      phoneBeneficiary: [""],
      relationship: [""],
      percentage: [0],
      uploadIdDocumentBeneficiary: [FILES],
    });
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
        idDiapazon: [""],
      }),
      beneficiaryForms: this.fb.group({
        beneficiaryType: ["", Validators.required],
        beneficiaries: this.fb.array<BeneficiaryFormGroup>([
          this.createOneBeneficiaryGroup(),
        ]),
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

        beneficiaryType: [""],
        beneficiaries: this.fb.array<BeneficiaryFormGroup>([
          this.createOneBeneficiaryGroup(),
        ]),
        idDiapazon: [""],
        sign: ["", Validators.required],
      }),
      moloPaymentForms: this.fb.group({
        cumulativeContributionsAmount: [0, Validators.required],
        totalAmountPayable: [0, Validators.required],
        paymentPhoneNumber: [
          "",
          [
            Validators.required,
            Validators.pattern("^[0-9]*$"),
            Validators.minLength(10),
            Validators.maxLength(10),
          ],
        ],
        paymentMethod: [PaymentMethod.UNKNOWN, Validators.required],
      }),
    });
  }
}
