import { TranslationService } from "&app/@core/utils";
import { CustomerInfos } from "&app/@shares";
import {
  handlePersonlTitle,
  handleIdentitiesDocuments,
} from "&app/@shares/constants";
import { Component, OnInit, ViewChild } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MatStepper } from "@angular/material/stepper";

@Component({
  selector: "app-subscription-mrh",
  templateUrl: "./subscription-mrh.component.html",
  styleUrls: ["./subscription-mrh.component.scss"],
})
export class SubscriptionMrhComponent implements OnInit {
  subscriptionSteperForms: FormGroup;
  customer: CustomerInfos;

  @ViewChild("stepper") myStepper: MatStepper;
  selectedIndex = 0;

  constructor(
    private fb: FormBuilder,
    private translationService: TranslationService,
  ) {}

  ngOnInit() {
    this.translationService.handleTranslation();
    this.handlesubscriptionSteperFormsForms();
  }

  stepperIndexChange(event: number) {
    console.log(event);

    this.myStepper.selectedIndex = event;
  }

  handleMrhSubscriptionFormsSummaryValue() {
    const {
      agentInfoForms,
      insuredInformationForms,
      mainInsuredQuestionnaireForms,
    } = this.subscriptionSteperForms.value;

    const title = handlePersonlTitle(insuredInformationForms.title);
    const partType = handleIdentitiesDocuments(
      insuredInformationForms.partType,
    );

    const presenceDayWindows = this.gethandleTranslateMessage(
      mainInsuredQuestionnaireForms.presenceDayWindows.toLowerCase(),
    );
    const haspetsOrNonDomesticAnimals = this.gethandleTranslateMessage(
      mainInsuredQuestionnaireForms.haspetsOrNonDomesticAnimals.toLowerCase(),
    );

    const hasGenerator = this.gethandleTranslateMessage(
      mainInsuredQuestionnaireForms.hasGenerator.toLowerCase(),
    );
    const hasAlarmSystemOrSubscriptionsService = this.gethandleTranslateMessage(
      mainInsuredQuestionnaireForms.hasAlarmSystemOrSubscriptionsService.toLowerCase(),
    );

    const hasSurveillanceCamera = this.gethandleTranslateMessage(
      mainInsuredQuestionnaireForms.hasSurveillanceCamera.toLowerCase(),
    );
    const hasSecurityLock = this.gethandleTranslateMessage(
      mainInsuredQuestionnaireForms.hasSecurityLock.toLowerCase(),
    );

    this.subscriptionSteperForms
      .get("mrhSubscriptionFormsSummary")
      ?.patchValue({
        agentcode: agentInfoForms.agentcode,
        title: this.gethandleTranslateMessage(title),
        fullName: insuredInformationForms.fullName,
        phone: insuredInformationForms.phone,
        email: insuredInformationForms.email,
        birthOfDate: insuredInformationForms.birthOfDate,
        commune: insuredInformationForms.commune,
        exactLocation: insuredInformationForms.exactLocation,
        partType: this.gethandleTranslateMessage(partType),
        partNo: insuredInformationForms.partNo?.name,
        rectoPart: insuredInformationForms.rectoPart?.name,
        backPart: insuredInformationForms.backPart?.name,
        presenceDayWindows: presenceDayWindows,
        haspetsOrNonDomesticAnimals: haspetsOrNonDomesticAnimals,
        hasGenerator: hasGenerator,
        hasAlarmSystemOrSubscriptionsService:
          hasAlarmSystemOrSubscriptionsService,
        hasSurveillanceCamera: hasSurveillanceCamera,
        hasSecurityLock: hasSecurityLock,
        homePhotos: mainInsuredQuestionnaireForms.homePhotos?.name,
      });
  }

  gethandleTranslateMessage(value: string) {
    let tiletTranslate = "";
    this.translationService
      .handleTranslateMessage(value)
      .subscribe((message) => {
        tiletTranslate = message;
      });
    return tiletTranslate;
  }

  handleSubmited() {
    console.log(
      "mrh subscription forms values",
      this.subscriptionSteperForms.value,
    );
  }

  handlesubscriptionSteperFormsForms() {
    this.subscriptionSteperForms = this.fb.group({
      agentInfoForms: this.fb.group({
        agentcode: ["", Validators.required],
      }),

      insuredInformationForms: this.fb.group({
        title: ["", Validators.required],
        fullName: ["", Validators.required],
        phone: [
          "",
          [
            Validators.required,
            Validators.pattern("^[0-9]*$"),
            Validators.minLength(10),
            Validators.maxLength(10),
          ],
        ],
        email: ["", [Validators.required, Validators.email]],
        birthOfDate: ["", Validators.required],
        commune: ["", Validators.required],
        exactLocation: ["", Validators.required],
        partType: ["", Validators.required],
        partNo: ["", Validators.required],
        rectoPart: ["", Validators.required],
        backPart: ["", Validators.required],
      }),
      mainInsuredQuestionnaireForms: this.fb.group({
        presenceDayWindows: ["No", Validators.required],
        haspetsOrNonDomesticAnimals: ["No", Validators.required],
        hasGenerator: ["No", Validators.required],
        hasAlarmSystemOrSubscriptionsService: ["No", Validators.required],
        hasSurveillanceCamera: ["No", Validators.required],
        hasSecurityLock: ["No", Validators.required],
        homePhotos: ["", Validators.required],
      }),

      mrhSubscriptionFormsSummary: this.fb.group({
        agentcode: [""],
        title: [""],
        fullName: [""],
        phone: [""],
        email: [""],
        birthOfDate: [""],
        commune: [""],
        exactLocation: [""],
        partType: [""],
        partNo: [""],
        rectoPart: [""],
        backPart: [""],
        effectiveDate: ["", Validators.required],
        expirationDate: ["", Validators.required],
        presenceDayWindows: [""],
        haspetsOrNonDomesticAnimals: [""],
        hasGenerator: [""],
        hasAlarmSystemOrSubscriptionsService: [""],
        hasSurveillanceCamera: [""],
        hasSecurityLock: [""],
        homePhotos: [""],

        sign: ["", Validators.required],
      }),

      paymentForms: this.fb.group({
        productName: ["", Validators.required],
        amount: ["", [Validators.required]],
        operatorFee: [""],
        totalAmount: ["", [Validators.required]],
        agencyCode: ["", Validators.required],
        reciptId: [""],
        datePaymnt: ["", Validators.required],
        paymentMethod: ["MP001", Validators.required],
        phnPhoneNo: [
          "",
          [
            Validators.required,
            Validators.pattern("^[0-9]*$"),
            Validators.minLength(10),
            Validators.maxLength(10),
          ],
        ],
      }),
    });
  }
}
