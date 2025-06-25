import {
  AfterViewInit,
  Component,
  Input,
  TrackByFunction,
} from "@angular/core";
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
<<<<<<< HEAD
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
=======
import { Observable } from "rxjs";
import {
  GetVechDetailsParam,
  VechDetails,
  Vehicle,
} from "&app/agent-modules/models/InfoServiceDS";
import { InfoserviceServiceService } from "&app/agent-modules/services/infoservice-service.service";
import { UserService } from "&app/@core/services/user-service";
import { UserModule } from "&app/@shares";
import { handleAutocompletionFilteredOptions } from "&app/@core/utils/handle-autocompletion-filtered-options";
import { MatDatepickerModule } from "@angular/material/datepicker";
>>>>>>> 5290cc84 (feat(chap-chap-auto): payment forms implemetation)

@Component({
  selector: "app-auto-chap-chap-payment-forms",
  standalone: true,
  imports: [
    CommonModule,
    TranslateModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
<<<<<<< HEAD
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
=======
    MatAutocompleteModule,
    MatDatepickerModule,
>>>>>>> 5290cc84 (feat(chap-chap-auto): payment forms implemetation)
  ],
  templateUrl: "./auto-chap-chap-payment-forms.component.html",
  styleUrl: "./auto-chap-chap-payment-forms.component.scss",
})
export class AutoChapChapPaymentFormsComponent implements AfterViewInit {
  @Input() subscriptionChapChapForms: FormGroup<AutoSubscriptionSteperForms>;
<<<<<<< HEAD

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

  formulaAmounts: Record<string, number> = {};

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
    console.log("autoChapChapCotationResp", this.autoChapChapCotationResp);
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

    this.checkedValableAcount();

    if (this.autoChapChapAssistance?.length) {
      this.setSelectedAssistance(this.autoChapChapAssistance[0]);
    }

    this.initializeDefaultFormulaAmounts();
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

  trackByAssistanceId(_: number, item: AutoChapChapAssistance): string {
    return item.id.toLocaleString();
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
    console.log("currentFormulas==>>", this.currentFormulas);

    if (this.autoChapChapAssistance?.length) {
      const defaultAssistance = this.autoChapChapAssistance[0];
      this.setSelectedAssistance(defaultAssistance);
    }
  }

  setSelectedAssistance(assistance: AutoChapChapAssistance): void {
    const control = this.subscriptionChapChapForms.get(
      "paymentForms.autoChapChapAssistance",
    );

    if (control) {
      control.setValue(assistance);
    }
  }

  openFormular(isSelected: boolean) {
    this.isSelectedFormulasArrowDown = !isSelected;
  }

  initializeDefaultFormulaAmounts() {
    this.formulasFormatedPosition.forEach((formula) => {
      const defaultAssistance = formula.assistance?.[0] ?? null;

      this.formulaAmounts[formula.formula] = this.getFormulaAmount(
        formula.formula,
        formula.premiumTotalPayer,
        defaultAssistance,
      );
    });
  }

  getFormulaAmount(
    formula: string,
    premiumTotalPayer: number,
    selectedAssistance: AutoChapChapAssistance | null,
  ): number {
    const assistanceMttc = selectedAssistance?.mttc ?? 0;
    const total = premiumTotalPayer + assistanceMttc;

    this.formulaAmounts[formula] = total;
    return total;
  }

  handleToPasseMediumFormulaToFirstPosition(
    formulas: AutoChapChapFormulesMotor[],
  ): AutoChapChapFormulesMotor[] {
    if (!Array.isArray(formulas) || formulas.length === 0) return [];

    return [...formulas].sort(
      (a, b) => b.premiumTotalPayer - a.premiumTotalPayer,
    );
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
    formula: string,
    premiumTotalPayer: number,
  ) {
    this.autoChapChapAssistanceSelected = assistance.value;
    console.log(
      "autoChapChapAssistanceSelected==>>",
      this.autoChapChapAssistanceSelected,
    );

    this.formulaAmounts[formula] = this.getFormulaAmount(
      formula,
      premiumTotalPayer,
      assistance.value,
    );

    this.currentFormulas?.assistance.forEach((value: AutoChapChapAssistance) =>
      this.setAssistanceSelectedTrue(value, assistance.value.id),
    );

    this.assistanceType = assistance.value.id;

    console.log("currentFormulas==>>", this.currentFormulas);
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
=======
  filteredOptions: Observable<Vehicle[]>;

  minDate: Date = new Date();

  getVehicleDetailsParam: GetVechDetailsParam = {
    agentID: "",
    type: 0,
  };
  vehicleDetails: Vehicle[] = [];
  agentDtls: UserModule;

  constructor(
    private infoservice: InfoserviceServiceService,
    private userService: UserService,
  ) {}

  ngAfterViewInit(): void {
    this.agentDtls = this.userService.getUserInfos();
    this.getVehicleDetailsParam.agentID = this.agentDtls.codedp;
    this.vehicleMakeList();
  }

  get registrationNoErrors() {
    const field = this.subscriptionChapChapForms
      ?.get("paymentForms")
      ?.get("registrationNo");

    if (field?.errors && (field.touched || field.dirty)) {
      return "req_field";
    }
    return null;
  }

  get makeErrors() {
    const field = this.subscriptionChapChapForms
      ?.get("paymentForms")
      ?.get("marke");
    if (field?.errors && (field.touched || field.dirty)) {
      return "req_field";
    }
    return undefined;
  }

  get modelErrors() {
    const field = this.subscriptionChapChapForms
      ?.get("paymentForms")
      ?.get("model");
    if (field?.errors && (field.touched || field.dirty)) {
      return "req_field";
    }
    return undefined;
  }
  get fullNameErrors() {
    const field = this.subscriptionChapChapForms
      ?.get("paymentForms")
      ?.get("fullname");
    if (field?.errors && (field.touched || field.dirty)) {
      return "req_field";
    }
    return undefined;
  }

  get phoneErrors() {
    const field = this.subscriptionChapChapForms
      ?.get("paymentForms")
      ?.get("ownerContact");
>>>>>>> 5290cc84 (feat(chap-chap-auto): payment forms implemetation)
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

<<<<<<< HEAD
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
    console.log();

    const startSaveBeforPaymentData = {
      annexeQuotationMotor: this.annexeQuotationMotor,
      formula: this.currentFormulas,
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
=======
  vehicleMakeList() {
    this.getVehicleDetailsParam.type = 0; // 1 for vehicle make
    this.infoservice
      .VehicleList(this.getVehicleDetailsParam)
      ?.subscribe(async (data: VechDetails) => {
        if (data.apistatus) {
          this.vehicleDetails = data.vehicleDtls;
          this.handleAutocompletion(this.vehicleDetails);
        }
      });
  }

  handleAutocompletion(vehiculeDetails: Vehicle[]) {
    const makeAbstractControl = this.subscriptionChapChapForms
      ?.get("paymentForms")
      ?.get("marke");

    this.filteredOptions = handleAutocompletionFilteredOptions(
      makeAbstractControl,
      vehiculeDetails,
    );
  }

  vehiculeDetailsTrackBy: TrackByFunction<{ make: string; model: string[] }> = (
    _: number,
    payementMethod: { make: string; model: string[] },
  ) => payementMethod.make;
>>>>>>> 5290cc84 (feat(chap-chap-auto): payment forms implemetation)
}
