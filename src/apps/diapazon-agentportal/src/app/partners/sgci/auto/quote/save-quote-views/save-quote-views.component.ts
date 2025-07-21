import { FormateNumbeService } from "&app/@core/services/formte-number.service";
import { CustomerInfos } from "&app/@shares";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import {
  AssistanceMotor,
  AsstandEqSelected,
  DevisMotorcycle,
  EquivalentMotor,
  FormulesMotor,
  Garantie2roues,
  GarantiesSelected,
  InfoQuotationMotor,
  InputsMotor,
  InputsMotorcycle,
  MotorAssistanceType,
  Motorcyclequotation,
  MotorFormulaType,
  MotorProductType,
  MotorTotalValuse,
  MotorTotalValuseAssistance,
  MotorTotalValuseVechleoptions,
  NewAssistance,
  NewAutoQuotationResp,
  NewFormules,
  NewGaranties,
  OfferMotor,
  SaveAutoQuoteCalcValuesResp,
  SaveMotorcycleQutationReq,
  SaveQuoteAutoDto,
  UnderwriterMotor,
  WarrantyMotor,
} from "&app/agent-modules/models/NonLifeQuoteDs";
import { NonlifeQuoteCalcAutoService } from "&app/agent-modules/services/nonlife-quote-calc-auto.service";
import { SaveQoutAuto } from "&app/agent-modules/services/save-quote-builder.service";
import { SaveQuoteDTO } from "&app/partners/sgci/modules/auto.modules";
import { AutoService } from "&app/partners/sgci/services/auto/auto.service";
import { SgciAuthService } from "&app/partners/sgci/services/sgci-auth/sgci-auth.service";
import { CommonModule, DatePipe } from "@angular/common";
import { Component, EventEmitter, Input, Output, signal } from "@angular/core";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatCardModule } from "@angular/material/card";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { MatOptionModule } from "@angular/material/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatExpansionModule } from "@angular/material/expansion";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { MatRadioModule } from "@angular/material/radio";
import { MatSelectModule } from "@angular/material/select";
import { MatStepperModule } from "@angular/material/stepper";
import { MatTooltipModule } from "@angular/material/tooltip";
import { Router } from "@angular/router";

import { TranslateModule } from "@ngx-translate/core";
import { Observable } from "rxjs";

@Component({
  selector: "app-save-quote-views",
  standalone: true,
  imports: [
    CommonModule,
    TranslateModule,
    MatRadioModule,
    ReactiveFormsModule,
    MatInputModule,
    MatFormFieldModule,
    MatIconModule,
    MatTooltipModule,
    MatCheckboxModule,
    MatButtonModule,
    MatStepperModule,
    MatExpansionModule,
    MatOptionModule,
    MatSelectModule,
    MatCardModule,
    MatDatepickerModule,
  ],
  templateUrl: "./save-quote-views.component.html",
  styleUrl: "./save-quote-views.component.scss",
})
export class SaveQuoteViewsComponent {
  @Output()
  inputChanged: EventEmitter<boolean> = new EventEmitter<boolean>();
  @Input() quoteAutoForms: FormGroup;

  Defense = false;
  liability = false;
  equivalentMotor: EquivalentMotor = {
    id: 0,
    indexVE: false,
    libelle: "",
    amount: 0,
    selectable: 0,
    refs: "",
    mttc: 0,
    mtax: 0,
  };
  assistanceMotor: AssistanceMotor = {
    id: 0,
    indexAA: false,
    assistance: "",
    montant: 0,
    selectionnable: 0,
    refs: "",
    mttc: 0,
    mtax: 0,
  };
  warrantyMotor: WarrantyMotor = {
    id: 0,
    garantie: "",
    montant: 0,
    obligatoire: 0,
    indexGarOP: false,
    refs: "",
    mttc: 0,
    mtax: 0,
  };

  formulesMotor: FormulesMotor = {
    positionId: 0,
    formula: "",
    premiumAnnualHT: 0,
    feesAccessory: 0,
    contributingAccessory: 0,
    taxes: 0,
    totalPremium: 0,
    amountFGA: 0,
    amountCEDEAO: 0,
    premiumTotalPayer: 0,
    primeRC: 0,
    soucrivableId: 0,
    soucrivable: "",
    garanties: [],
    assistance: [],
    vehiculeOption: [],
  };
  offerMotor: OfferMotor = {
    formules: [],
  };
  infoQuotationMotor: InfoQuotationMotor = {
    profession: "",
    motorPower: "",
    energy: "",
    dmc: "",
    valeurNeuve: 0,
    valeurVenale: 0,
    numberSeats: "",
    bonus: "",
    redComm: "",
    periodicity: 0,
    motorType: 0,
    categorie: "",
    nbrFormule: "",
    cotationNumber: "",
  };
  underwriterMotor: UnderwriterMotor = {
    periodicity: 0,
    annexeQuotationMotor: this.infoQuotationMotor,
    offer: this.offerMotor,
    accessory: [],
    garantie2roues: [],
  };

  newAutoQuotationResp: NewAutoQuotationResp;

  newAssistanceFormulas: NewFormules[];
  currentAssistanceFormulas: NewFormules;

  newGarantiesAuto: NewGaranties[];
  newTypesAssistance: NewAssistance[];

  formulesMotorSimpleThirdParty: FormulesMotor = {
    positionId: 0,
    formula: "",
    premiumAnnualHT: 0,
    feesAccessory: 0,
    contributingAccessory: 0,
    taxes: 0,
    totalPremium: 0,
    amountFGA: 0,
    amountCEDEAO: 0,
    premiumTotalPayer: 0,
    primeRC: 0,
    soucrivableId: 0,
    soucrivable: "",
    garanties: [],
    assistance: [],
    vehiculeOption: [],
  };
  formulesMotorThirdPartyFull: FormulesMotor = {
    positionId: 0,
    formula: "",
    premiumAnnualHT: 0,
    feesAccessory: 0,
    contributingAccessory: 0,
    taxes: 0,
    totalPremium: 0,
    amountFGA: 0,
    amountCEDEAO: 0,
    premiumTotalPayer: 0,
    primeRC: 0,
    soucrivableId: 0,
    soucrivable: "",
    garanties: [],
    assistance: [],
    vehiculeOption: [],
  };
  formulesMotorAllRisk: FormulesMotor = {
    positionId: 0,
    formula: "",
    premiumAnnualHT: 0,
    feesAccessory: 0,
    contributingAccessory: 0,
    taxes: 0,
    totalPremium: 0,
    amountFGA: 0,
    amountCEDEAO: 0,
    premiumTotalPayer: 0,
    primeRC: 0,
    soucrivableId: 0,
    soucrivable: "",
    garanties: [],
    assistance: [],
    vehiculeOption: [],
  };
  TotalValuseSlected: MotorTotalValuse = {
    totalPayPremium: 0,
    totalPublicLiabality: 0,
    totalPublicLiabalityobligatoire: false,
    totalDefence: 0,
    totalDefenceobligatoire: false,
    totalFire: 0,
    totalFireobligatoire: false,
    totalTheft: 0,
    totalTheftobligatoire: false,
    totalBrokenGlass: 0,
    totalBrokenGlassobligatoire: false,
    totalDamageAccident: 0,
    totalDamageAccidentobligatoire: false,
    totalAnticipatedAppeal: 0,
    totalAnticipatedAppealobligatoire: false,
    totalAFP: 0,
    totalAFPobligatoire: false,
    totalSDAces: 0,
    totalSDAcesobligatoire: false,
    totalPublicLiabalityVisible: false,
    totalDefenceVisible: false,
    totalFireVisible: false,
    totalTheftVisible: false,
    totalBrokenGlassVisible: false,
    totalDamageAccidentVisible: false,
    totalAnticipatedAppealVisible: false,
    totalAFPVisible: false,
    totalSDAcesVisible: false,
    totalPublicLiabalityChecked: false,
    totalDefenceChecked: false,
    totalFireChecked: false,
    totalTheftChecked: false,
    totalBrokenGlassChecked: false,
    totalDamageAccidentChecked: false,
    totalAnticipatedAppealChecked: false,
    totalAFPChecked: false,
    totalSDAcesChecked: false,
  };
  totalValueAssitance: MotorTotalValuseAssistance = {
    totalRescue: true,
    totalOxygen: false,
    totalZen: false,
    totalRelax: false,
    totalRescueamount: 0,
    totalOxygenamount: 0,
    totalZenamount: 0,
    totalRelaxamount: 0,
  };
  totalValuseVechleoptions: MotorTotalValuseVechleoptions = {
    replacevehicle: false,
    ConventionalValue: false,
    eqlvalent: false,
  };
  garantiesSelected: GarantiesSelected = {
    publicliability: false,
    defenseandAppeals: false,
    fire: false,
    theft: false,
    brokenGlass: false,
    sDAccessoryFlight: false,
    anticipatedAppeal: false,
    aFPTwin: false,
    damageFromAccidents: false,
  };
  motorAssistanceType: MotorAssistanceType = 0;
  motorProductType: MotorProductType = 0;
  slectdMotorFormulaType: MotorFormulaType = 1;

  asstandEqSelected: AsstandEqSelected = {
    vehiclEquilant: false,
    replacemnetVehicle: false,
    conventionalValue: false,
    asstnceSelectedType: this.motorAssistanceType,
  };
  inputsMotor: InputsMotor = {
    profession: "",
    energie: "",
    motorPower: "",
    legalQuality: "",
    dmc: "",
    valeurNeuve: 0,
    valeurVenale: 0,
    numberSeats: 0,
    typeClient: "",
    seniority: "",
    periodicity: 0,
    effectiveDate: "",
    authorClaim: "",
  };
  inputsMotorcycle: InputsMotorcycle = {
    profession: "",
    cylinder: "",
    typeClient: "",
    periodicity: 0,
    seniority: "",
    effectiveDate: "",
    authorClaim: "",
  };

  annexeQuotationMotor = {
    profession: "",
    motorPower: "",
    energy: "",
    dmc: "",
    valeurNeuve: "",
    valeurVenale: "",
    numberSeats: "",
    bonusCible: "",
    bonus: "",
    redComm: "",
    motorType: "",
    categorie: "",
    nbrFormule: "",
    cotationNumber: "",
  };

  selectedAsstandEq = {
    vehiclEquilant: true,

    replacemnetVehicle: true,

    conventionalValue: true,

    asstnceSelectedType: 0,
  };

  underwriterMotorObj = {
    periodicity: "",
    annexeQuotationMotor: this.annexeQuotationMotor,

    offer: {
      formules: [
        {
          garanties: [
            {
              id: 0,

              garantie: "string",

              montant: 0,

              obligatoire: 0,

              indexGarOP: true,

              refs: "string",

              mttc: 0,

              mtax: 0,
            },
          ],

          soucrivable: "string",

          soucrivableId: 0,

          primeRC: 0,

          premiumTotalPayer: 0,

          amountCEDEAO: 0,

          assistance: [
            {
              id: 0,

              indexAA: true,

              assistance: "string",

              montant: 0,

              selectionnable: 0,

              refs: "string",

              mttc: 0,

              mtax: 0,
            },
          ],

          amountFGA: 0,

          taxes: 0,

          contributingAccessory: 0,

          feesAccessory: 0,

          premiumAnnualHT: 0,

          formula: "string",

          positionId: 0,

          totalPremium: 0,

          vehiculeOption: [
            {
              id: 0,

              indexVE: true,

              libelle: "string",

              amount: 0,

              selectable: 0,

              refs: "string",

              mttc: 0,

              mtax: 0,
            },
          ],
        },
      ],

      newFormules: [
        {
          positionId: 0,

          formula: "string",

          premiumAnnualHT: 0,

          feesAccessory: 0,

          taxes: 0,

          totalPremium: 0,

          amountFGA: 0,

          amountCEDEAO: 0,

          premiumTotalPayer: 0,

          garanties: [
            {
              id: 0,

              garantieName: "string",

              montant: 0,

              obligatoire: true,
            },
          ],

          assistance: [
            {
              id: 0,

              indexAA: true,

              assistanceName: "string",

              montant: 0,

              selectionnable: true,

              refs: "string",

              mttc: 0,
            },
          ],

          soucrivableId: 0,

          soucrivable: "string",

          codeFormule: "string",

          primeRC: 0,
        },
      ],
    },
  };

  saveMotorQutationReq: SaveQuoteAutoDto;
  saveQuoteAutoData: SaveQoutAuto;
  saveAutoQuoteCalcValuesResp: SaveAutoQuoteCalcValuesResp;

  totalAmount = 0;
  currentPremiumTotalPayer = 0;

  slctedSubscrptionRadioBtn = "2";
  slctedAssitanceRadioBtn: string;
  isAutoCalculate = true;
  devisMotorcycle: DevisMotorcycle = {
    bonus: "",
    cylinder: "",
    profession: "",
    redComm: "",
  };
  garantie2roues: Garantie2roues[];
  motorcyclequotation: Motorcyclequotation = {
    garantie2roues: [],
    annexeQuotationMotorcycle: this.devisMotorcycle,
    formula: "",
    typeClient: "",
    premiumAnnualHT: 0,
    feesAccessory: 0,
    contributingAccessory: 0,
    taxes: 0,
    totalPremium: 0,
    amountFGA: 0,
    premiumTotalPayer: 0,
    cotationNumber: "",
    nombreMois: "",
    primeRC: 0,
    periodicity: 0,
  };

  formulasRadioButtonSelectedValue = "";

  bSimpleThirdpartyVisble: boolean;
  bThirdpartyFullVisble: boolean;
  saveMotorcycleQutationReq: SaveMotorcycleQutationReq = {
    customerEmail: "",
    producttype: 1,
    formulatype: 2,
    plancode: 0,
    totalPayPremium: 0,
    inputsMotorcycle: this.inputsMotorcycle,
    motorcyclequotationObj: this.motorcyclequotation,
  };
  currentAddedAcessoryAmount = 0;
  @Input() customer: CustomerInfos;
  isSubmitedLoading = false;

  assistanceType: number;
  assistanceSelected: NewAssistance;
  selectedFormula: string;
  selectedTypesAssistance: NewAssistance = {
    id: 0,
    indexAA: true,
    assistance: "AVANTAGE",
    montant: 0,
    selectionnable: 1,
    refs: "ASSIST-001",
    mttc: 0,
  };

  paskSupremInfo = "L'assureur rembourse intégralement le montant du sinistre.";
  readonly panelOpenState = signal(false);

  isSelectedFormulasArrowDown = false;
  mediumTotalAmount: number = 0;
  basiTotalAmount: number = 0;
  supprem1nTotalAmount: number = 0;
  supprem2nTotalAmount: number = 0;
  private formulaAmounts: Record<string, number> = {};

  constructor(
    private QuoteCalcAutoService: NonlifeQuoteCalcAutoService,
    private autoService: AutoService,
    private basicLoaderService: BasicLoaderService,
    public formateNumbeService: FormateNumbeService,
    private datepipe: DatePipe,
    private router: Router,
    private sgciAuthService: SgciAuthService,
  ) {}

  onView(isAutoCalculate: boolean): void {
    this.isAutoCalculate = isAutoCalculate;
    this.currentAddedAcessoryAmount = 0;

    if (isAutoCalculate) {
      this.handleAutoQuotation();
    } else {
      this.handleMotorcycleQuotation();
    }
  }

  private handleAutoQuotation(): void {
    this.newAutoQuotationResp = this.QuoteCalcAutoService?.getAutoQuoteCalc;
    const formules = this.newAutoQuotationResp?.offer?.formules;
    this.newAssistanceFormulas =
      this.handleToPasseMediumFormulaToFirstPosition(formules);
    const firstFormula = this.newAssistanceFormulas?.[0]?.formula;

    this.currentAssistanceFormulas =
      this.handleCurrenteAssistanceFormulasFound(firstFormula);

    this.mapPremiumsAmountsByFormula();

    const currentFormulas = this.currentAssistanceFormulas;

    this.quoteAutoForms
      .get("autoViewquoteForms.typesAssistance")
      ?.setValue(currentFormulas?.assistance?.[0]);

    this.newGarantiesAuto = currentFormulas?.garanties;
    this.totalAmount = currentFormulas?.premiumTotalPayer;
    this.newTypesAssistance = currentFormulas?.assistance;
  }

  handleToPasseMediumFormulaToFirstPosition(formules: NewFormules[]) {
    return [
      ...formules.filter((item) => item.formula === "MEDIUM+"),
      ...formules.filter((item) => item.formula !== "MEDIUM+"),
    ];
  }

  mapPremiumsAmountsByFormula() {
    this.newAssistanceFormulas?.forEach((value) => {
      if (value?.formula) {
        this.formulaAmounts[value.formula] = value.premiumTotalPayer;
      }
    });
  }

  private handleMotorcycleQuotation(): void {
    this.motorcyclequotation =
      this.QuoteCalcAutoService.getMotorCycleQuoteCalc();

    this.TotalValuseSlected = this.QuoteCalcAutoService.setmotorcycleGranties(
      this.motorcyclequotation,
    );

    const motoQuote = this.QuoteCalcAutoService?.motorcyclequotation;

    this.totalAmount = motoQuote?.premiumTotalPayer;
    this.currentPremiumTotalPayer = motoQuote?.premiumTotalPayer;
    this.garantie2roues = this.motorcyclequotation?.garantie2roues;
  }

  onFormularchecked(value: string) {
    this.selectedFormula = value;
    this.currentAssistanceFormulas = this.handleCurrenteAssistanceFormulasFound(
      this.selectedFormula,
    );
    this.totalAmount = this.currentAssistanceFormulas?.premiumTotalPayer;
    this.newGarantiesAuto = this.currentAssistanceFormulas?.garanties;
    this.newTypesAssistance = this.currentAssistanceFormulas?.assistance;
  }

  openFormular(isSelected: boolean) {
    this.isSelectedFormulasArrowDown = !isSelected;
  }

  handleCurrenteAssistanceFormulasFound(currentFormula: string) {
    this.formulasRadioButtonSelectedValue = currentFormula;

    return this.newAssistanceFormulas?.find(
      (value) => value?.formula === currentFormula,
    );
  }

  onCheckedTypesAssistance(event: { value: NewAssistance }, formulas: string) {
    this.selectedTypesAssistance = event.value;

    this.getSelectedFormulaAmount(formulas);
    this.totalAmount =
      this.currentAssistanceFormulas.premiumTotalPayer +
      this.selectedTypesAssistance.mttc;

    this.currentAssistanceFormulas?.assistance.map((value: NewAssistance) =>
      this.setAssistanceSelectedTrue(value, this.selectedTypesAssistance.id),
    );

    this.assistanceType = this.selectedTypesAssistance.id;
    this.assistanceSelected = this.selectedTypesAssistance;
  }

  setAssistanceSelectedTrue(value: NewAssistance, idSelected: number) {
    value.selectionnable = value.id === idSelected ? 1 : 0;
    value.indexAA = value.id === idSelected;
    return value;
  }

  getSelectedFormulaAmount(formula: string): void {
    if (!this.currentAssistanceFormulas || !this.selectedTypesAssistance)
      return;

    const total =
      this.currentAssistanceFormulas.premiumTotalPayer +
      this.selectedTypesAssistance.mttc;
    this.formulaAmounts[formula] = total;
  }

  getFormulaAmount(formula: string, defaultAmount: number): number {
    return this.formulaAmounts?.[formula] ?? defaultAmount;
  }

  subcrptionFormulaChange(event: { value: string }) {
    this.TotalValuseSlected.totalAFPobligatoire = false;
    this.TotalValuseSlected.totalAnticipatedAppealobligatoire = false;
    this.TotalValuseSlected.totalBrokenGlassobligatoire = false;
    this.TotalValuseSlected.totalDamageAccidentobligatoire = false;
    this.TotalValuseSlected.totalTheftobligatoire = false;
    this.TotalValuseSlected.totalSDAcesobligatoire = false;
    this.TotalValuseSlected.totalFireobligatoire = false;
    this.slctedAssitanceRadioBtn = "1";

    if (event.value === "1") {
      this.slctedSubscrptionRadioBtn = "1";
      this.TotalValuseSlected = this.QuoteCalcAutoService.setGarenties(
        this.QuoteCalcAutoService.formulesMotorAllRisk,
      );
      this.totalValueAssitance = this.QuoteCalcAutoService.setAssistance(
        this.QuoteCalcAutoService.formulesMotorAllRisk,
        this.underwriterMotor.annexeQuotationMotor.dmc,
      );
      this.totalValuseVechleoptions =
        this.QuoteCalcAutoService.setVechleoptions(
          this.QuoteCalcAutoService.formulesMotorAllRisk,
        );
      this.totalAmount =
        this.QuoteCalcAutoService.formulesMotorAllRisk.premiumTotalPayer;
      this.currentPremiumTotalPayer =
        this.QuoteCalcAutoService.formulesMotorAllRisk.premiumTotalPayer;
    } else if (event.value === "3") {
      this.slctedSubscrptionRadioBtn = "3";
      this.TotalValuseSlected = this.QuoteCalcAutoService.setGarenties(
        this.QuoteCalcAutoService.formulesMotorThirdPartyFull,
      );
      this.totalValueAssitance = this.QuoteCalcAutoService.setAssistance(
        this.QuoteCalcAutoService.formulesMotorThirdPartyFull,
        this.underwriterMotor.annexeQuotationMotor.dmc,
      );
      this.totalValuseVechleoptions =
        this.QuoteCalcAutoService.setVechleoptions(
          this.QuoteCalcAutoService.formulesMotorThirdPartyFull,
        );
      this.totalAmount =
        this.QuoteCalcAutoService.formulesMotorThirdPartyFull.premiumTotalPayer;
      this.currentPremiumTotalPayer =
        this.QuoteCalcAutoService.formulesMotorThirdPartyFull.premiumTotalPayer;
    } else if (event.value === "2") {
      this.slctedSubscrptionRadioBtn = "2";
      this.TotalValuseSlected = this.QuoteCalcAutoService.setGarenties(
        this.QuoteCalcAutoService.formulesMotorSimpleThirdParty,
      );
      this.totalValueAssitance = this.QuoteCalcAutoService.setAssistance(
        this.QuoteCalcAutoService.formulesMotorSimpleThirdParty,
        this.underwriterMotor.annexeQuotationMotor.dmc,
      );
      this.totalValuseVechleoptions =
        this.QuoteCalcAutoService.setVechleoptions(
          this.QuoteCalcAutoService.formulesMotorSimpleThirdParty,
        );

      this.totalAmount =
        this.QuoteCalcAutoService.formulesMotorSimpleThirdParty.premiumTotalPayer;
      this.currentPremiumTotalPayer =
        this.QuoteCalcAutoService.formulesMotorSimpleThirdParty.premiumTotalPayer;
    }
  }

  SubcrptionFormulaAssitanceChange(event: { value: string }) {
    this.slctedAssitanceRadioBtn = event.value;
    if (event.value === "1") {
      this.asstandEqSelected.asstnceSelectedType = MotorAssistanceType.Rescue;
    } else if (event.value === "2") {
      this.asstandEqSelected.asstnceSelectedType = MotorAssistanceType.Oxygen;
    } else if (event.value === "3") {
      this.asstandEqSelected.asstnceSelectedType = MotorAssistanceType.Zen;
    } else if (event.value === "4") {
      this.asstandEqSelected.asstnceSelectedType = MotorAssistanceType.Relax;
    }
    this.CalculateTotalAmount();
  }

  CalculateTotalAmount() {
    const Garanty = this.calculateTotalAmount();
    const Assitance = this.CalculateTotalAssitance();
    this.totalAmount = Garanty + Assitance;
  }

  CalculateTotalAssitance() {
    if (
      this.asstandEqSelected.asstnceSelectedType === MotorAssistanceType.Oxygen
    ) {
      return this.totalValueAssitance.totalOxygenamount;
    } else if (
      this.asstandEqSelected.asstnceSelectedType === MotorAssistanceType.Zen
    ) {
      return this.totalValueAssitance.totalZenamount;
    } else if (
      this.asstandEqSelected.asstnceSelectedType === MotorAssistanceType.Relax
    ) {
      return this.totalValueAssitance.totalRelaxamount;
    } else {
      return this.totalValueAssitance.totalRescueamount;
    }
  }

  chckBoxFireChange(event: { checked: boolean }) {
    this.garantiesSelected.fire = event.checked;
    this.CalculateTotalAmount();
  }

  chckTheftChange(event: { checked: boolean }) {
    this.garantiesSelected.theft = event.checked;
    this.CalculateTotalAmount();
  }

  chckDamageAccidentChange(event: { checked: boolean }) {
    this.garantiesSelected.damageFromAccidents = event.checked;
    this.CalculateTotalAmount();
  }

  chckBrokenGlassChange(event: { checked: boolean }) {
    this.garantiesSelected.brokenGlass = event.checked;
    this.CalculateTotalAmount();
  }

  chckAnticipatedAppealChange(event: { checked: boolean }) {
    this.garantiesSelected.anticipatedAppeal = event.checked;
    this.CalculateTotalAmount();
  }

  chckAFPChange(event: { checked: boolean }) {
    this.garantiesSelected.aFPTwin = event.checked;
    this.CalculateTotalAmount();
  }

  chckSDAcesoChange(event: { checked: boolean }) {
    this.garantiesSelected.sDAccessoryFlight = event.checked;
    this.CalculateTotalAmount();
  }

  private calculateTotalAmount(): number {
    let totalAmount = 0;

    // List of guarantees and their corresponding total values
    const guaranteesToCheck = [
      {
        selected: this.garantiesSelected.fire,
        total: this.TotalValuseSlected.totalFire,
      },
      {
        selected: this.garantiesSelected.theft,
        total: this.TotalValuseSlected.totalTheft,
      },
      {
        selected: this.garantiesSelected.damageFromAccidents,
        total: this.TotalValuseSlected.totalDamageAccident,
      },
      {
        selected: this.garantiesSelected.aFPTwin,
        total: this.TotalValuseSlected.totalAFP,
      },
      {
        selected: this.garantiesSelected.sDAccessoryFlight,
        total: this.TotalValuseSlected.totalSDAces,
      },
    ];

    // Loop through the guaranteesToCheck array to calculate total amount
    guaranteesToCheck.forEach((guarantee) => {
      if (guarantee.selected) {
        totalAmount += guarantee.total;
      }
    });

    // Conditions for TotalValuseSlected
    const totalValuesToCheck = [
      {
        checked: this.TotalValuseSlected.totalFireChecked,
        obligatoire: this.TotalValuseSlected.totalFireobligatoire,
        total: this.TotalValuseSlected.totalFire,
      },
      {
        checked: this.TotalValuseSlected.totalTheftChecked,
        obligatoire: this.TotalValuseSlected.totalTheftobligatoire,
        total: this.TotalValuseSlected.totalTheft,
      },
      {
        checked: this.TotalValuseSlected.totalBrokenGlassChecked,
        obligatoire: this.TotalValuseSlected.totalBrokenGlassobligatoire,
        total: this.TotalValuseSlected.totalBrokenGlass,
      },
      {
        checked: this.TotalValuseSlected.totalDamageAccidentChecked,
        obligatoire: this.TotalValuseSlected.totalDamageAccidentobligatoire,
        total: this.TotalValuseSlected.totalDamageAccident,
      },
      {
        checked: this.TotalValuseSlected.totalAnticipatedAppealChecked,
        obligatoire: this.TotalValuseSlected.totalAnticipatedAppealobligatoire,
        total: this.TotalValuseSlected.totalAnticipatedAppeal,
      },
      {
        checked: this.TotalValuseSlected.totalAFPChecked,
        obligatoire: this.TotalValuseSlected.totalAFPobligatoire,
        total: this.TotalValuseSlected.totalAFP,
      },
      {
        checked: this.TotalValuseSlected.totalSDAcesChecked,
        obligatoire: this.TotalValuseSlected.totalSDAcesobligatoire,
        total: this.TotalValuseSlected.totalSDAces,
      },
    ];

    totalValuesToCheck.forEach((value) => {
      if (value.checked && !value.obligatoire) {
        totalAmount += value.total;
      }
    });

    // Add accessory amount if required
    if (totalAmount !== this.currentPremiumTotalPayer) {
      const addedAccessoryAmount = this.getAcessorys(totalAmount);
      totalAmount += addedAccessoryAmount;
    }

    return totalAmount;
  }

  isSelectedFormula(formula: string): boolean {
    if (
      !this.isSelectedFormulasArrowDown &&
      !this.selectedFormula &&
      formula.includes("MEDIUM+")
    ) {
      return true;
    }
    return this.selectedFormula === formula;
  }

  getAcessorys(total: number) {
    for (const obj of this.QuoteCalcAutoService.motorAccessory) {
      if (total >= obj.begin && total <= obj.end) {
        return obj.fees;
      }
      if (obj.begin >= 100000) {
        if (total >= obj.begin) {
          return obj.fees;
        }
      }
    }
    return 0;
  }

  saveQuote() {
    this.isSubmitedLoading = true;

    if (this.isAutoCalculate) {
      this.handleQuotationSave(() =>
        this.autoService.postSGCIAutoQuoteSave(
          this.prepareAutoQuotationRequest() as unknown as SaveQuoteDTO,
        ),
      );
    } else {
      this.prepareMotorcycleQuotationRequest("customerEmail");
      this.handleQuotationSave(() =>
        this.QuoteCalcAutoService.MotorcycleQuoteSave(
          this.saveMotorcycleQutationReq,
        ),
      );
    }
  }

  private getPartnerClientInfo() {
    const partnerCustomerProfile =
      this.sgciAuthService.getPartnerCustomerProfile();
    return {
      email: partnerCustomerProfile.emailclient,
      firstname: partnerCustomerProfile.nameclient,
      lastname: partnerCustomerProfile.nameclient,
      phone: partnerCustomerProfile.phoneclient,
      address: "",
      birthdate: "",
    };
  }

  private prepareAutoQuotationRequest() {
    const autoSubscriptionForms = this.getAutoSubscriptionForms();
    const offer = this.createOffer();
    const underwriterMotorObj = { offer };
    const effectiveDate = this.formatEffectiveDate(
      autoSubscriptionForms.effdateFormControl,
    );

    const saveQuoteData = {
      effectiveDate,
      periodicity: this.newAutoQuotationResp?.periodicity ?? "",
      annexeQuotationMotor: {
        ...this.newAutoQuotationResp.annexeQuotationMotor,
        nbrePlace: this.newAutoQuotationResp.annexeQuotationMotor.numberSeats,
      },
      underwriterMotorObj,
      partnerClient: this.getPartnerClientInfo(),
    };

    return saveQuoteData;
  }

  private getAutoSubscriptionForms() {
    return this.quoteAutoForms.value?.autoSubscriptionForms;
  }

  private createOffer() {
    const garanties = this.currentAssistanceFormulas?.garanties.map(
      (garantie: { obligatoire: number }) => ({
        ...garantie,
        obligatoire: garantie.obligatoire === 1,
      }),
    );

    return {
      newFormules: [
        {
          positionId: this.currentAssistanceFormulas?.positionId ?? 0,
          formula: this.currentAssistanceFormulas?.formula ?? "",
          premiumAnnualHT: this.currentAssistanceFormulas?.premiumAnnualHT ?? 0,
          feesAccessory: this.currentAssistanceFormulas?.feesAccessory ?? 0,
          taxes: this.currentAssistanceFormulas?.taxes ?? 0,
          totalPremium: this.currentAssistanceFormulas?.totalPremium ?? 0,
          amountFGA: this.currentAssistanceFormulas?.amountFGA ?? 0,
          amountCEDEAO: this.currentAssistanceFormulas?.amountCEDEAO ?? 0,
          premiumTotalPayer: this.totalAmount ?? 0,
          garanties: garanties ?? [],
          assistance: this.currentAssistanceFormulas?.assistance ?? [],
          soucrivableId: this.currentAssistanceFormulas?.soucrivableId ?? 0,
          soucrivable: this.currentAssistanceFormulas?.soucrivable ?? "",
          primeRC: this.currentAssistanceFormulas?.primeRC ?? 0,
          contributingAccessory: 0,
          codeFormule: this.currentAssistanceFormulas?.codeFormule ?? "",
        },
      ],
    };
  }

  private formatEffectiveDate(date: Date): string | null {
    return this.datepipe.transform(date, "dd/MM/yyyy");
  }

  private prepareMotorcycleQuotationRequest(customerEmail: string) {
    this.saveMotorcycleQutationReq.plancode = 506;
    this.saveMotorcycleQutationReq.customerEmail = customerEmail;
    this.saveMotorcycleQutationReq.inputsMotorcycle =
      this.QuoteCalcAutoService.inputsMotorcycle;
    this.saveMotorcycleQutationReq.motorcyclequotationObj =
      this.QuoteCalcAutoService.motorcyclequotation;
    this.saveMotorcycleQutationReq.totalPayPremium = this.totalAmount;
  }

  private handleQuotationSave(saveMethod: () => Observable<any>) {
    this.basicLoaderService.handleBundleLoading(true);

    saveMethod().subscribe({
      next: (data: SaveAutoQuoteCalcValuesResp) => {
        this.saveAutoQuoteCalcValuesResp = data;
        this.basicLoaderService.handleBundleLoading(false);
        this.router.navigate(
          [`/Partners/SGCI/Auto/Subscription/${data.quoteAutoKey}`],
          {
            queryParams: { customerId: data.custumerID },
          },
        );
      },
      error: () => {
        this.onQuotationError();
      },
    });
  }

  private onQuotationError() {
    this.isSubmitedLoading = false;
    this.basicLoaderService.handleBundleLoading(false);
  }
}
