import { TranslationService } from "&app/@core/utils";
import { CustomerInfos } from "&app/@shares";
import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";

@Component({
  selector: "app-subscription-mrh",
  templateUrl: "./subscription-mrh.component.html",
  styleUrls: ["./subscription-mrh.component.scss"],
})
export class SubscriptionMrhComponent implements OnInit {
  subscriptionSteperForms: FormGroup;
  customer: CustomerInfos;

  constructor(
    private fb: FormBuilder,
    private translationService: TranslationService,
  ) {}

  ngOnInit() {
    this.translationService.handleTranslation();
    this.handlesubscriptionSteperFormsForms();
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
        effectiveDate: ["", Validators.required],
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
        accptFormControl: ["", Validators.required],
        chkAcceptCorrectInfo: ["", Validators.required],
        sign: ["", Validators.required],
      }),

      // paySummaryForms: this.fb.group({
      //   productName: ["", Validators.required],
      //   amount: ["", [Validators.required]],
      //   operatorFee: [""],
      //   totalAmount: ["", [Validators.required]],
      //   agencyCode: ["", Validators.required],
      //   reciptId: [""],
      //   datePaymnt: ["", Validators.required],
      //   paymentMethod: ["", Validators.required],
      //   phnPhoneNo: [
      //     "",
      //     [
      //       Validators.required,
      //       Validators.pattern("^[0-9]*$"),
      //       Validators.minLength(10),
      //       Validators.maxLength(10),
      //     ],
      //   ],
      // }),
    });
  }
}
