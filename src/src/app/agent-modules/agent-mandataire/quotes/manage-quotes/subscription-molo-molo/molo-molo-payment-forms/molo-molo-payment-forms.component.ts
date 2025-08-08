import { FormateNumbeService } from "&app/@core/services/formte-number.service";
import {
  BeneficiaireType,
  BeneficiaryFormsContentData,
  BeneficiaryFormsData,
  MoloMoloOption,
  MoloMoloOptionKey,
  MoloMoloQuoteData,
  MoloPaymentFormsData,
  PeriodicityLifeKey,
  SubscriptionBeneficiaryData,
  SubscriptionData,
  SubscriptionMoloMoloForms,
} from "&app/agent-modules/models/molo-molo.module";
import {
  Component,
  Input,
  OnChanges,
  OnInit,
  SimpleChanges,
} from "@angular/core";
import { FormGroup, FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { TranslateModule } from "@ngx-translate/core";
import { MatChipsModule } from "@angular/material/chips";
import { CommonModule } from "@angular/common";
import { MatStepperModule } from "@angular/material/stepper";
import { MatButtonModule } from "@angular/material/button";
import { MatInputModule } from "@angular/material/input";
import { MobilePaymentMethodViewsComponent } from "../../../../../../@shares/components/mobile-payment-method-views/mobile-payment-method-views.component";
import { PaymentMethodeResponse } from "&app/@shares/models/payment.module";
import { MoloMoloPaymentDataFormBuilderService } from "&app/agent-modules/services/molo-molo-payment-data-form-builder/molo-molo-payment-data-form-builder.service";
import {
  BuypolicyDocuments,
  Files,
} from "&app/agent-modules/models/subscriptionDS";
import { UserService } from "&app/@core/services/user-service";
import { UserModule } from "&app/@shares";
import { PaymentContext } from "&app/@core/utils/payment-context";
import { MoloMoloService } from "&app/agent-modules/services/molo-molo/molo-molo.service";
import { EncryptionService } from "&app/@core/services/encryption/encryption.service";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import { MoloMoloPaymentStrategyService } from "&app/agent-modules/services/molo-molo-payment-strategy/molo-molo-payment-strategy.service";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import {
  ProductName,
  SUBSCRIPTION_PRODUCT_TYPE,
} from "&app/agent-modules/models";
import { MatDialog } from "@angular/material/dialog";
import { CommunCheckedValableAcountModaleComponent } from "&app/@shares/components/commun-checked-valable-acount-modale/commun-checked-valable-acount-modale.component";

@Component({
  selector: "app-molo-molo-payment-forms",
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    TranslateModule,
    MatChipsModule,
    MatStepperModule,
    MatButtonModule,
    MobilePaymentMethodViewsComponent,
  ],
  templateUrl: "./molo-molo-payment-forms.component.html",
  styleUrl: "./molo-molo-payment-forms.component.scss",
})
export class MoloMoloPaymentFormsComponent implements OnInit, OnChanges {
  @Input() subscriptionMoloMoloForms: FormGroup<SubscriptionMoloMoloForms>;
  @Input() viewQuotesQuoteData: MoloMoloQuoteData;
  quotesQuoteData: MoloMoloQuoteData;
  subscriptionBeneficiaryDataDocument: Files[] = [];
  isValideNumber: boolean;
  isMethodeSelected: boolean;
  isRetrocommissionNumberValid: boolean;
  agentProfile: UserModule;
  isOrangeSelected = false;
  isMtnSelected = false;
  isWaveSelected = false;
  isMoovSelected = false;
  isValidPhoneNumber = false;

  buypolicyDocuments: BuypolicyDocuments;
  paymentData: PaymentMethodeResponse;
  fraisDadhesion: number;
  totalPayable: number;

  constructor(
    public formateNumbeService: FormateNumbeService,
    private userService: UserService,
    private paymentContext: PaymentContext<any>,
    private moloMoloService: MoloMoloService,
    private dialog: MatDialog,
    private encryptionService: EncryptionService,
    private basicLoaderService: BasicLoaderService,
    private quoteBuyServiceService: QuoteBuyServiceService,
  ) {}

  ngOnInit() {
    this.getAgentProfile();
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

  ngOnChanges(changes: SimpleChanges): void {
    const viewQuotesQuoteDataCurrentValue =
      changes.viewQuotesQuoteData.currentValue;
    this.quotesQuoteData = viewQuotesQuoteDataCurrentValue;
    this.fraisDadhesion = Number(this.quotesQuoteData?.fraisDadhesion) || 0;
    this.totalPayable =
      this.fraisDadhesion + (this.quotesQuoteData?.deathPremium || 0);
  }

  paymentmethodeSelected(methodSelected: PaymentMethodeResponse) {
    this.paymentData = methodSelected;
    this.isValideNumber = methodSelected.isValidPhoneNumber;
    const { isOrange, isWave, isMoov, isMtn } = methodSelected;
    this.isOrangeSelected = isOrange;
    this.isMtnSelected = isMtn;
    this.isWaveSelected = isWave;
    this.isMoovSelected = isMoov;
    this.isMethodeSelected = true;
  }

  getAgentProfile() {
    this.agentProfile = this.userService.getUserInfos();
  }

  get phoneNoFormControlErrors() {
    const field = this.subscriptionMoloMoloForms
      ?.get("moloPaymentForms")
      ?.get("paymentPhoneNumber");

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

  quotationOptions(value: number) {
    const periodicityMap: Record<string, MoloMoloOptionKey> = {
      [0]: "Standard",
      [1]: "Medium",
      [2]: "VIP",
      [3]: "VVIP",
    };

    return periodicityMap[value] || "";
  }

  formatPeriodicity(value: string): string {
    const periodicityMap: Record<string, PeriodicityLifeKey> = {
      [0]: "WEEKLY",
      [1]: "MONTHLY",
      [2]: "QUARTERLY",
      [3]: "BIANNUAL",
      [4]: "YEARLY",
    };

    return periodicityMap[value] || "";
  }

  async onSubmit() {
    const formData = this.subscriptionMoloMoloForms.value;
    const paymentForms: MoloPaymentFormsData = {
      cumulativeContributionsAmount:
        formData.moloPaymentForms.cumulativeContributionsAmount,
      totalAmountPayable: formData.moloPaymentForms.totalAmountPayable,
      paymentPhoneNumber: formData.moloPaymentForms.paymentPhoneNumber,
      paymentMethod: formData.moloPaymentForms.paymentMethod,
    };
    const paymentData = this.buildPaymentData(paymentForms);
    const beneficiaryData = this.mapBeneficiaries(
      formData.beneficiaryForms as BeneficiaryFormsData,
    );
    const molomoloInsuredForms = this.subscriptionMoloMoloForms
      .get("moloMoloInsuredForms")
      ?.getRawValue();

    this.buypolicyDocuments = this.buildPolicyDocuments(
      molomoloInsuredForms?.uploadIdDocument,
      formData.beneficiaryForms as BeneficiaryFormsData,
      formData.sommaryForms.sign,
    );

    const inputMoloMoloSubscription = this.buildSubscriptionInput(
      formData,
      beneficiaryData,
      paymentData,
    );

    const mappedOption = this.quotationOptions(
      this.viewQuotesQuoteData?.option,
    ) as unknown as MoloMoloOption;
    const mappedPeriodicity = this.formatPeriodicity(
      String(this.viewQuotesQuoteData?.periodicity),
    ) as any;

    // Create a new object if needed, or just use mappedOption where required
    const quotesQuoteData = {
      ...this.viewQuotesQuoteData,
      option: mappedOption,
      periodicity: mappedPeriodicity,
    };

    const subscriptionData =
      MoloMoloPaymentDataFormBuilderService.Builder.setProductCode(12)
        .setquoteID(quotesQuoteData?.quoteID?.toString())
        .setBuypolicyDocuments(this.buypolicyDocuments)
        .setSaveQuoteReqObj(quotesQuoteData)
        .setinputMoloMoloSubscription(inputMoloMoloSubscription)
        .build();

    this.quoteBuyServiceService.sycapayPaymentValueFrmForms =
      this.formatToPaymentData();

    this.paymentContext.setPaymentStrategy(
      new MoloMoloPaymentStrategyService(
        this.quoteBuyServiceService,
        this.moloMoloService,
        this.dialog,
        this.encryptionService,
        this.basicLoaderService,
      ),
    );
    this.paymentContext.processPayment(subscriptionData);
  }

  formatToPaymentData() {
    const { moloPaymentForms, emailExistForm } =
      this.subscriptionMoloMoloForms.value;

    const moloMoloInsuredForms = this.subscriptionMoloMoloForms
      .get("moloMoloInsuredForms")
      ?.getRawValue();
    return {
      totamt: this.totalPayable.toString().replace(/\s/g, ""),
      montant: Number(
        moloPaymentForms.totalAmountPayable.toString().replace(/\s/g, ""),
      ),
      telephone: moloPaymentForms.paymentPhoneNumber,
      productname: ProductName.MOLO_MOLO,
      customerID: Number(moloMoloInsuredForms.customerID),
      emailpayeur: emailExistForm.email,
      firstname: moloMoloInsuredForms.firstname,
      lastname: moloMoloInsuredForms.lastname,
      paymentMethodType: 0,
      operatorfee: 0,
      membershipFee: Number(this.viewQuotesQuoteData.fraisDadhesion),
      quoteId: this.viewQuotesQuoteData.quoteID.toString(),
      productType: SUBSCRIPTION_PRODUCT_TYPE.MOLO_MOLO,
      comPayer: this.viewQuotesQuoteData.moCommission.comPayer,
      numeroCotation: this.viewQuotesQuoteData.cotationNo ?? "",
      paymentData: this.paymentData,
    };
  }

  private buildPaymentData(paymentFormData: MoloPaymentFormsData) {
    return {
      paymentID: "",
      amount: paymentFormData.totalAmountPayable,
      date: this.getCurrentDate(),
      channelCode: "MP001",
      status: "SUCCESS",
    };
  }

  private mapBeneficiaries(
    beneficiaryForms: BeneficiaryFormsData,
  ): SubscriptionBeneficiaryData[] {
    return beneficiaryForms.beneficiaries.map((data: any) => ({
      gender: data.gender,
      firstname: data.firstnameBeneficiary,
      lastname: data.lastnameBeneficiary,
      birthdate: data.birthdateBeneficiary,
      relationshipCode: data.relationship,
      percentageOfDistribution: data.percentage,
      phone: data.phoneBeneficiary,
      email: data.email,
      lienFiliation: "",
      tauxCapital: "",
    }));
  }

  getCurrentDate() {
    const now = new Date();
    const day = String(now.getDate()).padStart(2, "0"); // Pads day to 2 digits
    const month = String(now.getMonth() + 1).padStart(2, "0"); // Pads month to 2 digits
    const year = now.getFullYear();
    const currenDate = `${year}-${month}-${day}`;
    return currenDate;
  }

  private extractBeneficiaryDocuments(beneficiaryForms: BeneficiaryFormsData) {
    return beneficiaryForms.beneficiaries.map(
      (data: BeneficiaryFormsContentData) => data.uploadIdDocumentBeneficiary,
    );
  }

  private buildPolicyDocuments(
    insuredDoc: Files,
    beneficiaryForms: BeneficiaryFormsData,
    sign: string,
  ) {
    const files =
      beneficiaryForms.beneficiaryType === BeneficiaireType.AUTRES
        ? [insuredDoc, ...this.extractBeneficiaryDocuments(beneficiaryForms)]
        : [insuredDoc];
    return { files, sign };
  }

  private buildSubscriptionInput(
    formData: any,
    beneficiaries: SubscriptionBeneficiaryData[],
    payment: any,
  ): SubscriptionData {
    // Filter out beneficiaries with any empty string value
    const validBeneficiaries = beneficiaries.every(
      (obj) => !Object.values(obj).some((value) => value === ""),
    )
      ? beneficiaries
      : [];

    const option = this.quotationOptions(this.viewQuotesQuoteData?.option);

    const periodicity = this.formatPeriodicity(
      String(this.viewQuotesQuoteData?.periodicity),
    );
    const molomoloInsuredForms = this.subscriptionMoloMoloForms
      .get("moloMoloInsuredForms")
      ?.getRawValue();
    const emailExistForm = this.subscriptionMoloMoloForms
      ?.get("emailExistForm")
      ?.getRawValue();

    return {
      subscriptionType: "AGENT",
      representativeAgentCode: this.agentProfile.codedp,
      option: option as MoloMoloOptionKey,
      periodicite: periodicity as PeriodicityLifeKey,
      dateEffet: this.viewQuotesQuoteData?.effectiveDate,
      contributionAmount: this.viewQuotesQuoteData?.deathPremium,
      insuredFirstName: molomoloInsuredForms.firstname,
      insuredLastName: molomoloInsuredForms.lastname,
      insuredPhone: molomoloInsuredForms.phone,
      customerEmail: emailExistForm.email,
      typeBeneficiaire: formData.beneficiaryForms.beneficiaryType,
      sign: formData.sommaryForms.sign,
      beneficiaries: validBeneficiaries,
      payment,
    };
  }
}
