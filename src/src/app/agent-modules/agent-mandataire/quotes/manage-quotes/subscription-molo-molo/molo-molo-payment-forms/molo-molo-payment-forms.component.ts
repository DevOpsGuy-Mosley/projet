import { FormateNumbeService } from "&app/@core/services/formte-number.service";
import {
  BeneficiaireType,
  MoloMoloQuoteData,
  PaymentMethod,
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
import { DialogService } from "&app/@shares/services/dialog/dialog.service";
import { MoloMoloPaymentStrategyService } from "&app/agent-modules/services/molo-molo-payment-strategy/molo-molo-payment-strategy.service";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";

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
  isValideNumber: any;
  phoneNumber: any;
  isRetrocommissionNumberValid: any;
  agentProfile: UserModule;
  isOrangeSelected = false;
  isMtnSelected = false;
  isWaveSelected = false;
  isMoovSelected = false;

  buypolicyDocuments: BuypolicyDocuments;

  constructor(
    public formateNumbeService: FormateNumbeService,
    private userService: UserService,
    private paymentContext: PaymentContext<any>,
    private moloMoloService: MoloMoloService,
    private _dialogService: DialogService,
    private encryptionService: EncryptionService,
    private basicLoaderService: BasicLoaderService,
    private quoteBuyServiceService: QuoteBuyServiceService,
  ) {}

  ngOnInit(): void {
    this.getAgentProfile();
  }

  ngOnChanges(changes: SimpleChanges): void {
    const viewQuotesQuoteDataCurrentValue =
      changes.viewQuotesQuoteData.currentValue;
    this.quotesQuoteData = viewQuotesQuoteDataCurrentValue;
  }

  onSelectedMobilePaiementMethod(value: string) {
    this.isOrangeSelected = value === PaymentMethod.ORANGE;
    this.isMtnSelected = value === PaymentMethod.MTN;
    this.isWaveSelected = value === PaymentMethod.WAVE;
    this.isMoovSelected = value === PaymentMethod.MOOV;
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

  paymentmethodeSelected(methodSelected: PaymentMethodeResponse) {
    console.log("methodSelected", methodSelected);
  }

  onSubmit() {
    const formData = this.subscriptionMoloMoloForms.value;
    const paymentData = this.buildPaymentData(formData.moloPaymentForms);
    const beneficiaryData = this.mapBeneficiaries(formData.beneficiaryForms);

    this.buypolicyDocuments = this.buildPolicyDocuments(
      formData.moloMoloInsuredForms.uploadIdDocument,
      formData.beneficiaryForms,
      formData.sommaryForms.sign,
    );

    const inputMoloMoloSubscription = this.buildSubscriptionInput(
      formData,
      beneficiaryData,
      paymentData,
    );

    const subscriptionData =
      MoloMoloPaymentDataFormBuilderService.Builder.setProductCode(12)
        .setquoteID(this.viewQuotesQuoteData?.quoteID?.toString())
        .setBuypolicyDocuments(this.buypolicyDocuments)
        .setSaveQuoteReqObj(this.viewQuotesQuoteData)
        .setinputMoloMoloSubscription(
          inputMoloMoloSubscription as unknown as SubscriptionData,
        )
        .build();

    console.log("subscriptionData==>>", subscriptionData);

    this.paymentContext.setPaymentStrategy(
      new MoloMoloPaymentStrategyService(
        this.quoteBuyServiceService,
        this.moloMoloService,
        this._dialogService,
        this.encryptionService,
        this.basicLoaderService,
      ),
    );

    this.paymentContext.processPayment(subscriptionData);
  }

  private buildPaymentData(paymentFormData: any) {
    return {
      paymentID: "",
      amount: paymentFormData.totalAmountPayable,
      date: "2025-05-31",
      channelCode: "MP001",
      status: "SUCCESS",
    };
  }

  private mapBeneficiaries(
    beneficiaryForms: any,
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

  private extractBeneficiaryDocuments(beneficiaryForms: any): any[] {
    return beneficiaryForms.beneficiaries.map(
      (data: any) => data.uploadIdDocumentBeneficiary,
    );
  }

  private buildPolicyDocuments(
    insuredDoc: any,
    beneficiaryForms: any,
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
  ) {
    return {
      subscriptionType: "AGENT",
      representativeAgentCode: this.agentProfile.codedp,
      option: this.viewQuotesQuoteData?.option,
      periodicite: this.viewQuotesQuoteData?.periodicity,
      dateEffet: this.viewQuotesQuoteData?.effectiveDate,
      contributionAmount: this.viewQuotesQuoteData?.deathPremium,
      insuredFirstName: formData.moloMoloInsuredForms.firstname,
      insuredLastName: formData.moloMoloInsuredForms.lastname,
      insuredPhone: formData.moloMoloInsuredForms.phone,
      typeBeneficiaire: formData.beneficiaryForms.beneficiaryType,
      sign: formData.sommaryForms.sign,
      beneficiaries,
      payment,
    };
  }
}
