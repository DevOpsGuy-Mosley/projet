import { TranslationService } from "&app/@core/utils/translation/translation.service";
import { FILES } from "&app/@shares/constants";
import {
  BENEFICIARY_TYPE_LABELS,
  DEFAULT_DATE_FORMAT,
  GENDER_LABELS,
  ID_CARD_TYPE_LABELS,
  MATRIMONIAL_STATUS_LABELS,
} from "&app/@shares/constants/molo-molo";
import {
  BeneficiaryFormGroup,
  Gender,
  MoloMoloInsuredFormsData,
  MoloMoloQuoteData,
  PaymentMethod,
  RelationshipCode,
  SommaryFormsData,
  SubscriptionMoloMoloForms,
} from "&app/agent-modules/models/molo-molo.module";
import { MoloMoloService } from "&app/agent-modules/services/molo-molo/molo-molo.service";
import { DatePipe } from "@angular/common";
import { Component, OnInit, ViewChild } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MatStepper } from "@angular/material/stepper";
import { ActivatedRoute } from "@angular/router";
import { MoloMoloPaymentFormsComponent } from "./molo-molo-payment-forms/molo-molo-payment-forms.component";

@Component({
  selector: "app-subscription-molo-molo",
  templateUrl: "./subscription-molo-molo.component.html",
  styleUrl: "./subscription-molo-molo.component.scss",
})
export class SubscriptionMoloMoloComponent implements OnInit {
  @ViewChild("stepper") myStepper: MatStepper;
  @ViewChild(MoloMoloPaymentFormsComponent)
  autoChapChapPaymentFormsComponent: MoloMoloPaymentFormsComponent;

  selectedIndex = 0;
  isEmailExit = false;

  subscriptionMoloMoloForms: FormGroup<SubscriptionMoloMoloForms>;
  isOtherToSpecify = false;
  quoteId: string;

  viewQuotesQuoteData: MoloMoloQuoteData;

  constructor(
    private fb: FormBuilder,
    private translationService: TranslationService,
    private datepipe: DatePipe,
    private moloMoloService: MoloMoloService,
    private route: ActivatedRoute,
  ) {
    this.handlesubscriptionSteperFormsForms();
    this.translationService.handleTranslation();
  }

  ngOnInit(): void {
    this.quoteId = this.route.snapshot.paramMap.get("quoteId") ?? "";
    this.getViewQuote();
  }

  getViewQuote() {
    const data = {
      quoteid: this.quoteId,
    };
    this.moloMoloService.postViewQuotesQuote(data).subscribe((response) => {
      this.viewQuotesQuoteData = response as MoloMoloQuoteData;
      this.handleInitialePaymentForms(response as MoloMoloQuoteData);
    });
  }
  handleInitialePaymentForms(quoteData: MoloMoloQuoteData) {
    const fraisDadhesion = Number(quoteData?.fraisDadhesion) || 0;
    const totalPayable = fraisDadhesion + (quoteData?.deathPremium || 0);
    this.subscriptionMoloMoloForms.get("moloPaymentForms")?.patchValue({
      cumulativeContributionsAmount: quoteData.cumulCotisationsBrutes,
      totalAmountPayable: totalPayable,
      paymentPhoneNumber: "",
      paymentMethod: PaymentMethod.ORANGE,
    });
  }

  handleEmailExitFormGoToNext(value: boolean) {
    this.isEmailExit = value;

    setTimeout(() => {
      this.myStepper.selectedIndex = 1;
    }, 1);
  }

  handleGoToNextInsuredForm(value: boolean) {
    if (value) {
      setTimeout(() => {
        this.myStepper.selectedIndex = 2;
      }, 1);
    }
  }

  handleGoTopaymentForm(value: boolean) {
    if (value) {
      setTimeout(() => {
        this.autoChapChapPaymentFormsComponent.checkedValableAcount();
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
    if (value) {
      this.translationService
        .handleTranslateMessage(value)
        .subscribe((message) => {
          tiletTranslate = message;
        });
    }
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

  dateTransform(
    date: Date | string | number,
    format: string = DEFAULT_DATE_FORMAT,
  ): string {
    return this.datepipe.transform(date, format) ?? "";
  }

  formatDate(date: Date | string | number): string {
    return this.dateTransform(date);
  }

  handleSetSommaryFormsValues(event: boolean): void {
    if (!event) return;

    const { emailExistForm, beneficiaryForms } =
      this.subscriptionMoloMoloForms.value;

    const moloMoloInsuredForms = this.subscriptionMoloMoloForms
      .get("moloMoloInsuredForms")
      ?.getRawValue();

    this.isOtherToSpecify = beneficiaryForms.beneficiaryType === "OTHER";

    const patchValues = {
      email: emailExistForm?.email ?? "",
      ...this.getInsuredData(moloMoloInsuredForms),
      ...this.getBeneficiaryData(beneficiaryForms),
    };

    this.subscriptionMoloMoloForms
      .get("sommaryForms")
      ?.patchValue(patchValues as SommaryFormsData);
  }

  private getInsuredData(
    data?: Partial<MoloMoloInsuredFormsData>,
  ): Partial<SommaryFormsData> {
    if (!data) {
      return {};
    }
    return {
      ...data,
      birthdate: data.birthdate
        ? this.formatDate(new Date(data.birthdate))
        : "",
      matrimonialstatus: this.getTranslatedLabel(
        this.handleMatrimonialstatusMap(data.matrimonialstatus ?? ""),
      ),
      gender: this.getTranslatedLabel(this.handleGenderMap(data.gender ?? "")),
      idCardType: this.getTranslatedLabel(
        this.handleIdCardTypeMap(data.idCardType ?? ""),
      ),
    };
  }

  private getBeneficiaryData(data: any): Partial<SommaryFormsData> {
    return {
      ...data,
      beneficiaryType: this.getTranslatedLabel(
        this.handleBeneficiaryTypeMap(data.beneficiaryType),
      ),
    };
  }

  private getTranslatedLabel(label: string): string {
    return this.gethandleTranslateMessage(label);
  }

  createOneBeneficiaryGroup(): BeneficiaryFormGroup {
    return this.fb.group({
      firstnameBeneficiary: [""],
      lastnameBeneficiary: [""],
      birthdateBeneficiary: [""],
      idCardTypeBeneficiary: [""],
      idNumberBeneficiary: [""],
      phoneBeneficiary: [""],
      email: [""],
      gender: [Gender.DEFAULT],
      relationship: [RelationshipCode.Default],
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
        customerID: [""],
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
        customerID: [""],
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
        paymentMethod: [PaymentMethod.UNKNOWN],
      }),
    });
  }
}
