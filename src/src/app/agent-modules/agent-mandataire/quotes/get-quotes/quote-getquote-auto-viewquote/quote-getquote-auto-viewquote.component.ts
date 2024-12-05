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
  NewAutoQuotationResp,
  NewFormules,
  NewGaranties,
  NewAssistance,
} from "&app/agent-modules/models/NonLifeQuoteDs";
import { NonlifeQuoteCalcAutoService } from "&app/agent-modules/services/nonlife-quote-calc-auto.service";
import { CustomerInfos, CustomerShareService } from "&app/@shares";

import { FormGroup } from "@angular/forms";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import { FormateNumbeService } from "&app/@core/services/formte-number.service";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import { DialogService } from "&app/@shares/services/dialog/dialog.service";
import { Observable } from "rxjs";
import { Garantie2roues } from "&app/agent-modules/models/chap-chap.model";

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
  ) {
    // const firstAssistanceFormula = this.newAssistanceFormulas[0].formula;
    // this.currentAssistanceFormulas = this.handleCurrenteAssistanceFormulasFound(
    //   firstAssistanceFormula,
    // );
    // this.totalAmount = this.currentAssistanceFormulas.premiumTotalPayer;
    // this.newGarantiesAuto = this.currentAssistanceFormulas.garanties;
    // this.newTypesAssistance = this.currentAssistanceFormulas.assistance;
  }

  onView(isAutoCalculate: boolean) {
    this.isAutoCalculate = isAutoCalculate;
    if (isAutoCalculate) {
      this.newAutoQuotationResp = this.QuoteCalcAutoService.getAutoQuoteCalc;

      this.newAssistanceFormulas = this.newAutoQuotationResp.offer.formules;

      const firstAssistanceFormula = this.newAssistanceFormulas[0].formula;

      this.currentAssistanceFormulas =
        this.handleCurrenteAssistanceFormulasFound(firstAssistanceFormula);
      this.totalAmount = this.currentAssistanceFormulas.premiumTotalPayer;
      this.newTypesAssistance = this.currentAssistanceFormulas.assistance;
    } else {
      this.motorcyclequotation =
        this.QuoteCalcAutoService.getMotorCycleQuoteCalc();
      this.TotalValuseSlected = this.QuoteCalcAutoService.setmotorcycleGranties(
        this.motorcyclequotation,
      );
      this.totalAmount =
        this.QuoteCalcAutoService?.motorcyclequotation?.premiumTotalPayer;
      this.currentPremiumTotalPayer =
        this.QuoteCalcAutoService?.motorcyclequotation?.premiumTotalPayer;

      this.garantie2roues = this.motorcyclequotation.garantie2roues;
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
    return this.newAssistanceFormulas.find(
      (value) => value.formula === currentFormula,
    );
  }

  onCheckedTypesAssistance(event: { value: NewAssistance }) {
    const newAssistance = event.value;
    this.totalAmount =
      this.currentAssistanceFormulas.premiumTotalPayer + newAssistance.mttc;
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
    const Garanty = this.calculateTotalGaranty();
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

  calculateTotalGaranty() {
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
    const customerEmail = this.getCustomerEmail();

    if (this.isAutoCalculate) {
      this.prepareAutoQuotationRequest(customerEmail);
      this.handleQuotationSave(() =>
        this.QuoteCalcAutoService.AutoQuoteSave(this.saveMotorQutationReq),
      );
    } else {
      this.prepareMotorcycleQuotationRequest(customerEmail);
      this.handleQuotationSave(() =>
        this.QuoteCalcAutoService.MotorcycleQuoteSave(
          this.saveMotorcycleQutationReq,
        ),
      );
    }
  }

  private getCustomerEmail(): string {
    return this.quoteServiceService.newSimulationEmail ?? this.customer.emailID;
  }

  private prepareAutoQuotationRequest(customerEmail: string) {
    this.saveMotorQutationReq.underwriterMotorObj = this.underwriterMotor;

    this.saveMotorQutationReq.formulatype = this.getFormulaType();
    this.saveMotorQutationReq.plancode = this.getPlanCode();
    this.saveMotorQutationReq.selectedGaranties = this.getSelectedGaranties();
    this.saveMotorQutationReq.TotalPayPremium = this.totalAmount;
    this.saveMotorQutationReq.inputsMotor =
      this.QuoteCalcAutoService.inputsMotor;
    this.saveMotorQutationReq.customerEmail = customerEmail;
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

  private getFormulaType(): MotorFormulaType {
    switch (this.slctedSubscrptionRadioBtn) {
      case "1":
        return MotorFormulaType.AllRisk;
      case "3":
        return MotorFormulaType.FullThird;
      case "2":
        return MotorFormulaType.SimpleThird;
      default:
        throw new Error("Invalid subscription radio button value.");
    }
  }

  private getPlanCode(): number {
    switch (this.slctedSubscrptionRadioBtn) {
      case "1":
        return 501;
      case "3":
        return 503;
      case "2":
        return 502;
      default:
        throw new Error("Invalid subscription radio button value.");
    }
  }

  private getSelectedGaranties(): any {
    return {
      publicliability: this.TotalValuseSlected.totalPublicLiabalityChecked,
      defenseandAppeals: this.TotalValuseSlected.totalDefenceChecked,
      aFPTwin: this.TotalValuseSlected.totalAFPChecked,
      anticipatedAppeal: this.TotalValuseSlected.totalAnticipatedAppealChecked,
      brokenGlass: this.TotalValuseSlected.totalBrokenGlassChecked,
      damageFromAccidents: this.TotalValuseSlected.totalDamageAccidentChecked,
      theft: this.TotalValuseSlected.totalTheftChecked,
      sDAccessoryFlight: this.TotalValuseSlected.totalSDAcesChecked,
      fire: this.TotalValuseSlected.totalFireChecked,
    };
  }

  private handleQuotationSave(saveMethod: () => Observable<any>) {
    this.basicLoaderService.handleBundleLoading(true);

    saveMethod().subscribe({
      next: (data: SaveAutoQuoteCalcValuesResp) => {
        this.saveAutoQuoteCalcValuesResp = data;
        this.basicLoaderService.handleBundleLoading(false);

        if (this.saveAutoQuoteCalcValuesResp.apiStatus) {
          this.onQuotationSuccess();
        }
      },
      error: () => {
        this.onQuotationError();
      },
    });
  }

  private onQuotationSuccess() {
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

  private onQuotationError() {
    this.isSubmitedLoading = false;
    this.basicLoaderService.handleBundleLoading(false);
  }
}
