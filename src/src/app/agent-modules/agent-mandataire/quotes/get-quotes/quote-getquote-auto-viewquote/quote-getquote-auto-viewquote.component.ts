import { Component, EventEmitter, Input, Output } from "@angular/core";
import { QuoteGetquoteSuccesspopupComponent } from "../quote-getquote-successpopup/quote-getquote-successpopup.component";
import {
  EquivalentMotor,
  AssistanceMotor,
  WarrantyMotor,
  FormulesMotor,
  OfferMotor,
  InfoQuotationMotor,
  UnderwriterMotor,
  MotorTotalValuse,
  MotorTotalValuseAssistance,
  MotorTotalValuseVechleoptions,
  GarantiesSelected,
  MotorAssistanceType,
  MotorProductType,
  MotorFormulaType,
  AsstandEqSelected,
  InputsMotor,
  InputsMotorcycle,
  SaveMotorQutationReq,
  SaveAutoQuoteCalcValuesResp,
  DevisMotorcycle,
  Motorcyclequotation,
  SaveMotorcycleQutationReq,
} from "&app/agent-modules/models/NonLifeQuoteDs";
import { NonlifeQuoteCalcAutoService } from "&app/agent-modules/services/nonlife-quote-calc-auto.service";
import { CustomerInfos, CustomerShareService } from "&app/@shares";

import { FormGroup } from "@angular/forms";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import { FormateNumbeService } from "&app/@core/services/formte-number.service";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import { DialogService } from "&app/@shares/services/dialog/dialog.service";

@Component({
  selector: "app-quote-getquote-auto-viewquote",
  templateUrl: "./quote-getquote-auto-viewquote.component.html",
  styleUrls: ["./quote-getquote-auto-viewquote.component.scss"],
})
export class QuoteGetquoteAutoViewquoteComponent {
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
  saveMotorQutationReq: SaveMotorQutationReq = {
    customerEmail: "",
    producttype: this.motorProductType,
    formulatype: this.slectdMotorFormulaType,
    plancode: 0,
    TotalPayPremium: 0,
    selectedGaranties: this.garantiesSelected,
    selectedAsstandEq: this.asstandEqSelected,
    underwriterMotorObj: this.underwriterMotor,
    underwriterMotorUserSelectedObj: this.underwriterMotor,
    inputsMotor: this.inputsMotor,
  };
  saveAutoQuoteCalcValuesResp: SaveAutoQuoteCalcValuesResp;

  totalAmount = 0;
  currentPremiumTotalPayer = 0;
  slctedSubscrptionRadioBtn = "2";
  slctedAssitanceRadioBtn: string;
  autoCalculation = false;
  devisMotorcycle: DevisMotorcycle = {
    bonus: "",
    cylinder: "",
    profession: "",
    redComm: "",
  };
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

  constructor(
    private QuoteCalcAutoService: NonlifeQuoteCalcAutoService,
    private customerShareService: CustomerShareService,
    private quoteServiceService: QuoteServiceService,
    private basicLoaderService: BasicLoaderService,
    public formateNumbeService: FormateNumbeService,
    private _dialogService: DialogService,
  ) {}

  onView() {
    this.autoCalculation = this.QuoteCalcAutoService.autoCalculation;
    if (this.QuoteCalcAutoService?.autoCalculation) {
      this.underwriterMotor = this.QuoteCalcAutoService.getAutoQuoteCalc();
      this.QuoteCalcAutoService.setAutoQuoteCalcFormulaValues();
      this.bAllriskVisble = this.QuoteCalcAutoService?.bAllrisk;
      this.bSimpleThirdpartyVisble =
        this.QuoteCalcAutoService?.bSimpleThirdparty;
      this.bThirdpartyFullVisble = this.QuoteCalcAutoService?.bThirdpartyFull;
      if (this.QuoteCalcAutoService?.bAllrisk) {
        this.TotalValuseSlected = this.QuoteCalcAutoService.setGarenties(
          this.QuoteCalcAutoService?.formulesMotorAllRisk,
        );
        this.totalValueAssitance = this.QuoteCalcAutoService.setAssistance(
          this.QuoteCalcAutoService?.formulesMotorAllRisk,
          this.underwriterMotor.annexeQuotationMotor?.dmc,
        );
        this.totalValuseVechleoptions =
          this.QuoteCalcAutoService.setVechleoptions(
            this.QuoteCalcAutoService?.formulesMotorAllRisk as FormulesMotor,
          );
        this.totalAmount =
          this.QuoteCalcAutoService?.formulesMotorAllRisk?.premiumTotalPayer;
        this.currentPremiumTotalPayer =
          this.QuoteCalcAutoService?.formulesMotorAllRisk?.premiumTotalPayer;
        this.slctedSubscrptionRadioBtn = "1";
      } else if (this.QuoteCalcAutoService?.bThirdpartyFull) {
        this.TotalValuseSlected = this.QuoteCalcAutoService.setGarenties(
          this.QuoteCalcAutoService?.formulesMotorThirdPartyFull,
        );
        this.totalValueAssitance = this.QuoteCalcAutoService.setAssistance(
          this.QuoteCalcAutoService?.formulesMotorThirdPartyFull,
          this.underwriterMotor?.annexeQuotationMotor?.dmc,
        );
        this.totalValuseVechleoptions =
          this.QuoteCalcAutoService.setVechleoptions(
            this.QuoteCalcAutoService
              ?.formulesMotorThirdPartyFull as FormulesMotor,
          );

        this.totalAmount =
          this.QuoteCalcAutoService?.formulesMotorThirdPartyFull?.premiumTotalPayer;
        this.currentPremiumTotalPayer =
          this.QuoteCalcAutoService?.formulesMotorThirdPartyFull?.premiumTotalPayer;
        this.slctedSubscrptionRadioBtn = "3";
      } else if (this.QuoteCalcAutoService?.bSimpleThirdparty) {
        this.TotalValuseSlected = this.QuoteCalcAutoService.setGarenties(
          this.QuoteCalcAutoService?.formulesMotorSimpleThirdParty,
        );
        this.totalValueAssitance = this.QuoteCalcAutoService.setAssistance(
          this.QuoteCalcAutoService?.formulesMotorSimpleThirdParty,
          this.underwriterMotor?.annexeQuotationMotor?.dmc,
        );
        this.totalValuseVechleoptions =
          this.QuoteCalcAutoService.setVechleoptions(
            this.QuoteCalcAutoService?.formulesMotorSimpleThirdParty,
          );

        this.totalAmount =
          this.QuoteCalcAutoService?.formulesMotorSimpleThirdParty?.premiumTotalPayer;
        this.currentPremiumTotalPayer =
          this.QuoteCalcAutoService?.formulesMotorSimpleThirdParty?.premiumTotalPayer;
        this.slctedSubscrptionRadioBtn = "2";
      }
      this.slctedAssitanceRadioBtn = "1";
    } else {
      const motorCycleQuoteCalc =
        this.QuoteCalcAutoService.getMotorCycleQuoteCalc();
      this.TotalValuseSlected =
        this.QuoteCalcAutoService.setmotorcycleGranties(motorCycleQuoteCalc);
      this.totalAmount =
        this.QuoteCalcAutoService?.motorcyclequotation?.premiumTotalPayer;
      this.currentPremiumTotalPayer =
        this.QuoteCalcAutoService?.motorcyclequotation?.premiumTotalPayer;
    }
    this.currentAddedAcessoryAmount = 0;
  }

  onFormularchecked(event: { value: string }) {
    const formulaChecked = event.value;
    this.currentAssistanceFormulas =
      this.handleCurrenteAssistanceFormulasFound(formulaChecked);
    this.totalAmount = this.currentAssistanceFormulas.premiumTotalPayer;
    this.newGarantiesAuto = this.currentAssistanceFormulas.garanties;
    this.newTypesAssistance = this.currentAssistanceFormulas.assistance;
  }

  handleCurrenteAssistanceFormulasFound(currentFormula: string) {
    this.formulasRadioButtonSelectedValue = currentFormula;

    return this.newAssistanceFormulas.find(
      (value) => value.formula === currentFormula,
    );
  }

  onCheckedTypesAssistance(event: { value: NewAssistance }) {
    const newAssistance = event.value;
    this.totalAmount =
      this.currentAssistanceFormulas.premiumTotalPayer + newAssistance.mttc;

    this.currentAssistanceFormulas?.assistance.map((value) =>
      this.setAssistanceSelectedTrue(value, newAssistance.id),
    );

    this.assistanceType = newAssistance.id;
    this.assistanceSelected = newAssistance;
  }

  setAssistanceSelectedTrue(value: NewAssistance, idSelected: number) {
    value.selectionnable = value.id === idSelected ? 1 : 0;
    value.indexAA = value.id === idSelected;
    return value;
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
          this.QuoteCalcAutoService.formulesMotorAllRisk as FormulesMotor,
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
          this.QuoteCalcAutoService
            .formulesMotorThirdPartyFull as FormulesMotor,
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
          this.QuoteCalcAutoService
            .formulesMotorSimpleThirdParty as FormulesMotor,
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
    const Garanty = this.CalculateTotalGaranty();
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

  CalculateTotalGaranty() {
    let totalAmount = this.currentPremiumTotalPayer;

    if (this.garantiesSelected.anticipatedAppeal) {
      totalAmount =
        totalAmount + this.TotalValuseSlected.totalAnticipatedAppeal;
    }

    if (this.garantiesSelected.brokenGlass) {
      totalAmount = totalAmount + this.TotalValuseSlected.totalBrokenGlass;
    }

    if (this.garantiesSelected.fire) {
      totalAmount = totalAmount + this.TotalValuseSlected.totalFire;
    }

    if (this.garantiesSelected.theft) {
      totalAmount = totalAmount + this.TotalValuseSlected.totalTheft;
    }

    if (this.garantiesSelected.damageFromAccidents) {
      totalAmount = totalAmount + this.TotalValuseSlected.totalDamageAccident;
    }

    if (this.garantiesSelected.theft) {
      totalAmount = totalAmount + this.TotalValuseSlected.totalTheft;
    }

    if (this.garantiesSelected.aFPTwin) {
      totalAmount = totalAmount + this.TotalValuseSlected.totalAFP;
    }

    if (this.garantiesSelected.sDAccessoryFlight) {
      totalAmount = totalAmount + this.TotalValuseSlected.totalSDAces;
    }

    if (
      this.TotalValuseSlected.totalFireChecked === true &&
      this.TotalValuseSlected.totalFireobligatoire != true
    ) {
      totalAmount = totalAmount + this.TotalValuseSlected.totalFire;
    }
    if (
      this.TotalValuseSlected.totalTheftChecked === true &&
      this.TotalValuseSlected.totalTheftobligatoire != true
    ) {
      totalAmount = totalAmount + this.TotalValuseSlected.totalTheft;
    }
    if (
      this.TotalValuseSlected.totalBrokenGlassChecked === true &&
      this.TotalValuseSlected.totalBrokenGlassobligatoire != true
    ) {
      totalAmount = totalAmount + this.TotalValuseSlected.totalBrokenGlass;
    }
    if (
      this.TotalValuseSlected.totalDamageAccidentChecked === true &&
      this.TotalValuseSlected.totalDamageAccidentobligatoire != true
    ) {
      totalAmount = totalAmount + this.TotalValuseSlected.totalDamageAccident;
    }
    if (
      this.TotalValuseSlected.totalAnticipatedAppealChecked === true &&
      this.TotalValuseSlected.totalAnticipatedAppealobligatoire != true
    ) {
      totalAmount =
        totalAmount + this.TotalValuseSlected.totalAnticipatedAppeal;
    }
    if (
      this.TotalValuseSlected.totalAFPChecked === true &&
      this.TotalValuseSlected.totalAFPobligatoire != true
    ) {
      totalAmount = totalAmount + this.TotalValuseSlected.totalAFP;
    }
    if (
      this.TotalValuseSlected.totalSDAcesChecked === true &&
      this.TotalValuseSlected.totalSDAcesobligatoire != true
    ) {
      totalAmount = totalAmount + this.TotalValuseSlected.totalSDAces;
    }

    if (totalAmount !== this.currentPremiumTotalPayer) {
      const AddedAcessoryAmount = this.getAcessorys(totalAmount);

      totalAmount = totalAmount + AddedAcessoryAmount;
    }
    return totalAmount;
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

    const customerEmail =
      this.quoteServiceService.newSimulationEmail ?? this.customer.emailID;
    this.isSubmitedLoading = true;
    if (this.autoCalculation) {
      this.saveMotorQutationReq.underwriterMotorObj = this.underwriterMotor;
      if (this.slctedSubscrptionRadioBtn === "1") {
        this.saveMotorQutationReq.formulatype = MotorFormulaType.AllRisk;
        this.saveMotorQutationReq.plancode = 501;
      } else if (this.slctedSubscrptionRadioBtn === "3") {
        this.saveMotorQutationReq.formulatype = MotorFormulaType.FullThird;
        this.saveMotorQutationReq.plancode = 503;
      } else if (this.slctedSubscrptionRadioBtn === "2") {
        this.saveMotorQutationReq.formulatype = MotorFormulaType.SimpleThird;
        this.saveMotorQutationReq.plancode = 502;
      }
      this.saveMotorQutationReq.selectedGaranties = this.garantiesSelected;
      this.saveMotorQutationReq.TotalPayPremium = this.totalAmount;
      this.saveMotorQutationReq.inputsMotor =
        this.QuoteCalcAutoService.inputsMotor;

      this.saveMotorQutationReq.selectedGaranties.publicliability =
        this.TotalValuseSlected.totalPublicLiabalityChecked;
      this.saveMotorQutationReq.selectedGaranties.defenseandAppeals =
        this.TotalValuseSlected.totalDefenceChecked;
      this.saveMotorQutationReq.selectedGaranties.aFPTwin =
        this.TotalValuseSlected.totalAFPChecked;
      this.saveMotorQutationReq.selectedGaranties.anticipatedAppeal =
        this.TotalValuseSlected.totalAnticipatedAppealChecked;
      this.saveMotorQutationReq.selectedGaranties.brokenGlass =
        this.TotalValuseSlected.totalBrokenGlassChecked;
      this.saveMotorQutationReq.selectedGaranties.damageFromAccidents =
        this.TotalValuseSlected.totalDamageAccidentChecked;
      this.saveMotorQutationReq.selectedGaranties.theft =
        this.TotalValuseSlected.totalTheftChecked;
      this.saveMotorQutationReq.selectedGaranties.sDAccessoryFlight =
        this.TotalValuseSlected.totalSDAcesChecked;
      this.saveMotorQutationReq.selectedGaranties.fire =
        this.TotalValuseSlected.totalFireChecked;

      this.saveMotorQutationReq.customerEmail = customerEmail;

      this.basicLoaderService.handleBundleLoading(true);

      this.QuoteCalcAutoService.AutoQuoteSave(
        this.saveMotorQutationReq,
      ).subscribe({
        next: (data) => {
          this.basicLoaderService.handleBundleLoading(false);
          this.saveAutoQuoteCalcValuesResp = data;
          if (this.saveAutoQuoteCalcValuesResp.apiStatus) {
            this.isSubmitedLoading = false;
            this.customerShareService.setCustomer({
              emailID: "",
              firstName: "",
              lastName: "",
              phoneNumber: "",
              dateofBirth: "",
            });
            this.quoteServiceService.newSimulationEmail = undefined;
            this._dialogService.showDialog(QuoteGetquoteSuccesspopupComponent);
          }
        },
        error: () => {
          this.isSubmitedLoading = false;
          this.basicLoaderService.handleBundleLoading(false);
        },
      });
      return this.saveAutoQuoteCalcValuesResp;
    } else {
      this.saveMotorcycleQutationReq.plancode = 506;
      this.saveMotorcycleQutationReq.customerEmail = customerEmail;

      this.saveMotorcycleQutationReq.inputsMotorcycle =
        this.QuoteCalcAutoService.inputsMotorcycle;

      this.saveMotorcycleQutationReq.motorcyclequotationObj =
        this.QuoteCalcAutoService.motorcyclequotation;
      this.saveMotorcycleQutationReq.totalPayPremium = this.totalAmount;

      this.basicLoaderService.handleBundleLoading(true);
      this.QuoteCalcAutoService.MotorcycleQuoteSave(
        this.saveMotorcycleQutationReq,
      ).subscribe({
        next: (data) => {
          this.saveAutoQuoteCalcValuesResp = data;

          this.basicLoaderService.handleBundleLoading(false);
          if (this.saveAutoQuoteCalcValuesResp.apiStatus) {
            this._dialogService.showDialog(QuoteGetquoteSuccesspopupComponent);
          }
        },
        error: () => {
          this.isSubmitedLoading = false;
          this.basicLoaderService.handleBundleLoading(false);
        },
      });
      return this.saveAutoQuoteCalcValuesResp;
    }
  }
}
