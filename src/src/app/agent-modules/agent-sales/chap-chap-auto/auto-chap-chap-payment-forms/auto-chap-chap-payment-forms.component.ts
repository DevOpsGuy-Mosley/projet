import { Component, Input } from "@angular/core";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";
import {
  AutoChapChapAnnexeQuotationMotor,
  AutoChapChapAssistance,
  AutoChapChapCotationResp,
  AutoChapChapFormulesMotor,
  AutoChapChapGaranties,
  AutoSubscriptionSteperForms,
} from "../../models/chap-chap-auto.modules";
import { TranslateModule } from "@ngx-translate/core";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { CommonModule } from "@angular/common";
import { MatAutocompleteModule } from "@angular/material/autocomplete";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MobilePaymentMethodViewsComponent } from "../../../../@shares/components/mobile-payment-method-views/mobile-payment-method-views.component";
import { PaymentMethodeResponse } from "&app/@shares/models/payment.module";
import { MatButtonModule } from "@angular/material/button";
import { MatDialog, MatDialogModule } from "@angular/material/dialog";
import { PaymentProcessModalesComponent } from "&app/@shares/components/payment-process-modales/payment-process-modales.component";
import { SUBSCRIPTION_PRODUCT_TYPE } from "&app/agent-modules/models";
import { MatStepperModule } from "@angular/material/stepper";
import { MatCardModule } from "@angular/material/card";
import { MatIconModule } from "@angular/material/icon";
import { FormateNumbeService } from "&app/@core/services/formte-number.service";
import { MatSelectModule } from "@angular/material/select";
import { MatOptionModule } from "@angular/material/core";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { SouscriptionMotorsCorrectInfosComponent } from "&app/@shares/components/souscription-motors-correct-infos/souscription-motors-correct-infos.component";
import { MotorsOverallConditionComponent } from "&app/@shares/components/motors-overall-condition/motors-overall-condition.component";
import { ChapChapAutoService } from "../../services/chap-chap-auto/chap-chap-auto.service";
import { PaymentProcessData } from "&app/@shares/models/sycapay";
import { ChapChapSaveBeforPaymentResp } from "../../models/chap-chap.model";
import { UserService } from "&app/@core/services/user-service";
import { CommunCheckedValableAcountModaleComponent } from "&app/@shares/components/commun-checked-valable-acount-modale/commun-checked-valable-acount-modale.component";

@Component({
  selector: "app-auto-chap-chap-payment-forms",
  standalone: true,
  imports: [
    CommonModule,
    TranslateModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatOptionModule,
    MatAutocompleteModule,
    MatDatepickerModule,
    MatButtonModule,
    MatStepperModule,
    MatCardModule,
    MatIconModule,
    MatCheckboxModule,
    MatDialogModule,
    MobilePaymentMethodViewsComponent,
    CommunCheckedValableAcountModaleComponent,
  ],
  templateUrl: "./auto-chap-chap-payment-forms.component.html",
  styleUrl: "./auto-chap-chap-payment-forms.component.scss",
})
export class AutoChapChapPaymentFormsComponent {
  @Input() subscriptionChapChapForms: FormGroup<AutoSubscriptionSteperForms>;

  paymentData: PaymentMethodeResponse;
  isValideNumber = false;
  isMethodeSelected = false;
  isOrangeSelected = false;
  isMtnSelected = false;
  isWaveSelected = false;
  isMoovSelected = false;

  totalAmount = 0;

  autoChapChapCotationResp: AutoChapChapCotationResp;
  formulasFormatedPosition: AutoChapChapFormulesMotor[];
  currentFormulas: AutoChapChapFormulesMotor;
  autoChapChapGaranties: AutoChapChapGaranties[];
  autoChapChapAssistance: AutoChapChapAssistance[];
  annexeQuotationMotor: AutoChapChapAnnexeQuotationMotor;

  isSelectedFormulasArrowDown = false;
  selectedFormula: string;
  autoChapChapAssistanceSelected: AutoChapChapAssistance;

  processedAssistances: AutoChapChapAssistance[] = [];

  assistanceType: number;

  private formulaAmounts: Record<string, number> = {};

  formulasRadioButtonSelectedValue = "";
  isRetrocommissionNumberValid = false;

  processedAssistancesTable: AutoChapChapAssistance[][] = [];

  constructor(
    private readonly dialog: MatDialog,
    private chapChapAutoService: ChapChapAutoService,
    public formateNumbeService: FormateNumbeService,
    private readonly userService: UserService,
  ) {}

  handleAutoChapChapCotationRespToViews(
    cotationResp: AutoChapChapCotationResp,
  ) {
    this.autoChapChapCotationResp = cotationResp;
    this.annexeQuotationMotor =
      this.autoChapChapCotationResp.annexeQuotationMotor;
    const formules = cotationResp?.offer?.formules;
    this.formulasFormatedPosition =
      this.handleToPasseMediumFormulaToFirstPosition(formules);
    const firstFormula = this.formulasFormatedPosition?.[0]?.formula;
    this.currentFormulas = this.foundCurrenteFormulas(firstFormula);

    this.autoChapChapGaranties = this.currentFormulas?.garanties;
    this.totalAmount = this.currentFormulas?.premiumTotalPayer;
    this.autoChapChapAssistance = this.currentFormulas?.assistance;

    this.mapPremiumsAmountsByFormula();

    // const control = this.subscriptionChapChapForms.get(
    //   "paymentForms.autoChapChapAssistance",
    // );

    // if (control?.value == null && this.autoChapChapAssistance?.length > 0) {
    //   control.setValue(this.autoChapChapAssistance[0]);
    // }

    this.checkedValableAcount();
    this.processAssistancesList();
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
  processAssistances(assistances: AutoChapChapAssistance[], index: number) {
    const firstAssistances = assistances[index];
    this.handleAssistanceLabelAndSetEachDefaultvalue(firstAssistances);
    this.processedAssistances = assistances;
    return this.processedAssistances;
  }

  processAssistancesList(): void {
    this.processedAssistancesTable = this.formulasFormatedPosition.map(
      (formula) => {
        const list = formula.assistance || [];
        const first = list[0];
        if (first) {
          this.handleAssistanceLabelAndSetEachDefaultvalue(first);
        }
        return list;
      },
    );
  }

  trackByAssistanceId(_: number, item: AutoChapChapAssistance): string {
    return item.id.toLocaleString();
  }

  handleAssistanceLabelAndSetEachDefaultvalue(
    assistance: AutoChapChapAssistance,
  ) {
    const control = this.subscriptionChapChapForms.get(
      "paymentForms.autoChapChapAssistance",
    );

    control.setValue(assistance);
  }

  isSelectedFormula(formula: string): boolean {
    const highestPremiumTotalPayer = this.formulasFormatedPosition.reduce(
      (prev, curr) =>
        curr.premiumTotalPayer > prev.premiumTotalPayer ? curr : prev,
    );

    if (
      !this.isSelectedFormulasArrowDown &&
      !this.selectedFormula &&
      formula === highestPremiumTotalPayer.formula
    ) {
      return true;
    }
    return this.selectedFormula === formula;
  }

  onFormularchecked(value: string) {
    this.selectedFormula = value;
    this.currentFormulas = this.foundCurrenteFormulas(this.selectedFormula);
    this.totalAmount = this.currentFormulas?.premiumTotalPayer;
    this.autoChapChapGaranties = this.currentFormulas?.garanties;
    this.autoChapChapAssistance = this.currentFormulas?.assistance;
  }

  openFormular(isSelected: boolean) {
    this.isSelectedFormulasArrowDown = !isSelected;
  }

  getFormulaAmount(
    formula: string,
    premiumTotalPayer: number,
    assistance: AutoChapChapAssistance[],
  ): number {
    let total: number = 0;
    let firstAssistancemttc = 0;
    firstAssistancemttc = assistance[0]?.mttc ?? 0;
    total = premiumTotalPayer + firstAssistancemttc;

    this.formulaAmounts[formula] = total;
    return this.formulaAmounts[formula];
  }

  handleToPasseMediumFormulaToFirstPosition(
    formulas: AutoChapChapFormulesMotor[],
  ): AutoChapChapFormulesMotor[] {
    if (!formulas?.length) return [];

    const highest = formulas.reduce((prev, curr) =>
      curr.premiumTotalPayer > prev.premiumTotalPayer ? curr : prev,
    );

    const others = formulas.filter((f) => f !== highest);

    return [highest, ...others];
  }

  isHighestPremium(
    formules: AutoChapChapFormulesMotor[],
    currentFormula: AutoChapChapFormulesMotor,
  ): boolean {
    const maxPremium = Math.max(...formules.map((f) => f.premiumTotalPayer));
    return currentFormula.premiumTotalPayer === maxPremium;
  }

  foundCurrenteFormulas(currentFormula: string) {
    this.formulasRadioButtonSelectedValue = currentFormula;

    return this.formulasFormatedPosition?.find(
      (value) => value?.formula === currentFormula,
    );
  }

  mapPremiumsAmountsByFormula() {
    this.formulasFormatedPosition?.forEach((value) => {
      if (value?.formula) {
        this.formulaAmounts[value.formula] = value.premiumTotalPayer;
      }
    });
  }

  onCheckedTypesAssistance(
    assistance: { value: AutoChapChapAssistance },
    formulas: string,
    premiumTotalPayer: number,
  ) {
    this.autoChapChapAssistanceSelected = assistance.value;
    console.log("assistance ===>", assistance.value);

    this.totalAmount = this.getSelectedFormulaAmount(
      formulas,
      premiumTotalPayer,
    );
    this.currentFormulas?.assistance.map((value: AutoChapChapAssistance) =>
      this.setAssistanceSelectedTrue(
        value,
        this.autoChapChapAssistanceSelected.id,
      ),
    );

    this.assistanceType = this.autoChapChapAssistanceSelected.id;
  }

  getSelectedFormulaAmount(formula: string, premiumTotalPayer: number) {
    if (!this.currentFormulas || !this.autoChapChapAssistanceSelected)
      return null;

    const total = premiumTotalPayer + this.autoChapChapAssistanceSelected.mttc;
    this.formulaAmounts[formula] = total;
    return this.formulaAmounts[formula];
  }

  setAssistanceSelectedTrue(value: AutoChapChapAssistance, idSelected: number) {
    value.selectionnable = value.id === idSelected ? 1 : 0;
    value.indexAA = value.id === idSelected;
    return value;
  }

  get paymentTelephoneNumberErrors() {
    const field = this.subscriptionChapChapForms
      ?.get("paymentForms")
      ?.get("paymentTelephoneNumber");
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
    this.paymentData = methodSelected;
    this.isValideNumber = methodSelected.isValidPhoneNumber;

    this.isOrangeSelected = methodSelected.isOrange;
    this.isMtnSelected = methodSelected.isMtn;
    this.isWaveSelected = methodSelected.isWave;
    this.isMoovSelected = methodSelected.isMoov;
    this.isMethodeSelected = true;

    let selectedMethod: string | undefined;
    if (methodSelected.isOrange) {
      selectedMethod = "ORANGE";
    } else if (methodSelected.isMtn) {
      selectedMethod = "MTN";
    } else if (methodSelected.isWave) {
      selectedMethod = "WAVE";
    } else if (methodSelected.isMoov) {
      selectedMethod = "MOOV";
    }

    if (selectedMethod) {
      this.subscriptionChapChapForms
        .get("paymentForms")
        ?.get("paymentMethod")
        ?.setValue(selectedMethod);
    }
  }

  linkCorrectInfo() {
    this.dialog.open(SouscriptionMotorsCorrectInfosComponent, {
      width: "50%",
    });
  }

  linkTerms() {
    this.dialog.open(MotorsOverallConditionComponent, {
      width: "50%",
    });
  }

  onSubmitToBuy() {
    const startSaveBeforPaymentData = {
      cotationNumber: this.annexeQuotationMotor.cotationNumber,
    };

    this.chapChapAutoService
      .saveBeforePaymentChapChapMotor(startSaveBeforPaymentData)
      .subscribe({
        next: (response) => {
          this.handledPaymentProcessData(response);
        },
      });
  }

  isInvalidFroms() {
    const { paymentForms } = this.subscriptionChapChapForms.value;

    const isValid =
      this.subscriptionChapChapForms?.get("paymentForms")?.invalid ||
      !paymentForms.conditionsTermsAccepted ||
      !paymentForms.exactInformationAccepted;
    return isValid || !this.isRetrocommissionNumberValid;
  }

  handledPaymentProcessData(response: ChapChapSaveBeforPaymentResp) {
    const { paymentForms, ownerInformationForm } =
      this.subscriptionChapChapForms.value;
    const paymentProcessData: PaymentProcessData = {
      paymentNumber: paymentForms.paymentTelephoneNumber,
      fullName: `${ownerInformationForm.firstname} ${ownerInformationForm.lastname}`,
      premiumTotalPayer: this.totalAmount,
      numeroCotation: this.annexeQuotationMotor.cotationNumber,
      response: response.details,
      productType: SUBSCRIPTION_PRODUCT_TYPE.CHAP_CHAP_AUTO,
      paymentmethodeData: this.paymentData,
      comPayer: this.currentFormulas.commission.comPayer,
      customerID: 0,
      quoteId: 0,
    };
    this.dialog.open(PaymentProcessModalesComponent, {
      data: paymentProcessData,
      width: "35%",
      disableClose: true,
    });
  }

  handleDialogOpened() {
    const formValues = this.subscriptionChapChapForms.value;

    const paymentProcessData = {
      paymentNumber: formValues.paymentForms.paymentTelephoneNumber,
      fullName: `${formValues.ownerInformationForm.firstname} ${formValues.ownerInformationForm.firstname}`,
      premiumTotalPayer: 8000,
      numeroCotation: "DNSC0012458",
      response: {
        orderID: "250.638863744822254721",
        ussdOrange: "*144*1*1*250.638863744822254721#",
        ussdMtn: "*165*1*1*250.638863744822254721#",
      },
      productType: SUBSCRIPTION_PRODUCT_TYPE.CHAP_CHAP_AUTO,
      paymentmethodeData: this.paymentData,
    };

    this.dialog.open(PaymentProcessModalesComponent, {
      data: paymentProcessData,
      width: "35%",
      disableClose: true,
    });
  }
}
