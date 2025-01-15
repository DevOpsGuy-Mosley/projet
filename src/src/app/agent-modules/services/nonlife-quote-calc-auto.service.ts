import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import { CommonService } from "../commonutilservices/common.service";
import {
  AssistanceMotor,
  CalcInputsMotor,
  DevisMotorcycle,
  EquivalentMotor,
  FormulesMotor,
  InfoQuotationMotor,
  InputsMotor,
  InputsMotorcycle,
  InputsMotorcycleDto,
  MotorAccessory,
  Motorcyclequotation,
  MotorFormulaType,
  MotorTotalValuse,
  MotorTotalValuseAssistance,
  MotorTotalValuseVechleoptions,
  MotorType,
  NewAutoQuotationResp,
  NewAutoQuoteCalcMotorDto,
  OfferMotor,
  SaveAutoQuoteCalcValuesResp,
  SaveMotorcycleQutationReq,
  SaveMotorQutationReq,
  UnderwriterMotor,
  WarrantyMotor,
} from "../models/NonLifeQuoteDs";
import { PeriodicityNonLife } from "../models/subscriptionDS";
import { ApiService } from "&app/@core/services/api.service";
import { map } from "rxjs";
import { SaveQoutAuto } from "./save-quote-builder.service";

@Injectable({
  providedIn: "root",
})
export class NonlifeQuoteCalcAutoService {
  endPointQuote = "api/Quote";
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
  motorAccessory: MotorAccessory[] = [];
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
    periodicity: PeriodicityNonLife.MONTHLY,
    motorType: MotorType.PHYSIQUE,
    categorie: "",
    nbrFormule: "",
    cotationNumber: "",
  };
  underwriterMotor: UnderwriterMotor = {
    periodicity: PeriodicityNonLife.MONTHLY,
    annexeQuotationMotor: this.infoQuotationMotor,
    offer: this.offerMotor,
    accessory: [],
  };

  newAutoQuotationResp: NewAutoQuotationResp;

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

  bAllrisk = false;
  bSimpleThirdparty = false;
  bThirdpartyFull = false;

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

  TotalValuse: MotorTotalValuse = {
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
  inputsMotor: InputsMotor;
  inputsMotorcycle: InputsMotorcycle = {
    profession: "",
    cylinder: "",
    typeClient: "",
    periodicity: 0,
    seniority: "",
    effectiveDate: "",
    authorClaim: "",
  };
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
  autoCalculation: boolean;
  SlectdMotorFormulaType: MotorFormulaType;

  constructor(
    private http: HttpClient,
    private apiService: ApiService,
    private commonService: CommonService,
  ) {}

  MotorCycleQuoteCalc(value: any) {
    this.inputsMotorcycle = value?.inputsMotorcycle;

    return this.apiService
      ._post<
        InputsMotorcycleDto,
        UnderwriterMotor
      >(`${this.endPointQuote}/CalcQuoteMotorcycles`, value)
      .pipe(map((responses: UnderwriterMotor) => responses));
  }

  setMotorCycleQuoteCalc(value: Motorcyclequotation, isAuto: boolean) {
    this.motorcyclequotation = value;
    this.autoCalculation = isAuto;
  }
  getMotorCycleQuoteCalc() {
    this.autoCalculation = false;
    return this.motorcyclequotation;
  }

  MotorcycleQuoteSave(vlue: SaveMotorcycleQutationReq) {
    const urls = environment.serverUrl + "api/Quote/SaveCustomerQuotesMotor";
    const response = this.http.post<SaveAutoQuoteCalcValuesResp>(urls, vlue);
    return response;
  }
  setmotorcycleGranties(formules: Motorcyclequotation) {
    const tempTotalValuseformules: MotorTotalValuse = {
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

    if (formules.garantie2roues.length !== 0) {
      for (const objInfo of formules.garantie2roues) {
        if (objInfo.refs === "G-001") {
          //"RESPONSABILITÉ CIVILE"
          tempTotalValuseformules.totalPublicLiabalityVisible = true;
          tempTotalValuseformules.totalPublicLiabality = objInfo.amount;

          tempTotalValuseformules.totalPublicLiabalityobligatoire = true;

          tempTotalValuseformules.totalPublicLiabalityChecked =
            tempTotalValuseformules.totalPublicLiabalityobligatoire;
        } else if (objInfo.refs === "G-002") {
          //"DÉFENSE ET RECOURS"
          tempTotalValuseformules.totalDefenceVisible = true;
          tempTotalValuseformules.totalDefence = objInfo.amount;

          tempTotalValuseformules.totalDefenceobligatoire = true;

          tempTotalValuseformules.totalDefenceChecked =
            tempTotalValuseformules.totalDefenceobligatoire;
        } else if (objInfo.refs === "G-003") {
          tempTotalValuseformules.totalAnticipatedAppealVisible = true;
          tempTotalValuseformules.totalAnticipatedAppeal = objInfo.amount;

          tempTotalValuseformules.totalAnticipatedAppealobligatoire = true;

          tempTotalValuseformules.totalAnticipatedAppealChecked =
            tempTotalValuseformules.totalAnticipatedAppealobligatoire;
        } else if (objInfo.refs === "G-007") {
          // "VOL(VOL + VOL À MAIN ARMÉE)"
          tempTotalValuseformules.totalTheftVisible = true;
          tempTotalValuseformules.totalTheft = objInfo.amount;

          tempTotalValuseformules.totalTheftobligatoire = true;

          tempTotalValuseformules.totalTheftChecked =
            tempTotalValuseformules.totalTheftobligatoire;
        } else if (objInfo.refs === "G-008") {
          //"INCENDIE"
          tempTotalValuseformules.totalFireVisible = true;
          tempTotalValuseformules.totalFire = objInfo.amount;

          tempTotalValuseformules.totalFireobligatoire = true;

          tempTotalValuseformules.totalFireChecked =
            tempTotalValuseformules.totalFireobligatoire;
        } else if (objInfo.refs === "G-005") {
          // "BRIS DE GLACES"
          tempTotalValuseformules.totalBrokenGlassVisible = true;
          tempTotalValuseformules.totalBrokenGlass = objInfo.amount;

          tempTotalValuseformules.totalBrokenGlassobligatoire = true;

          tempTotalValuseformules.totalBrokenGlassChecked =
            tempTotalValuseformules.totalBrokenGlassobligatoire;
        } else if (objInfo.refs === "G-009") {
          // "DOMMAGES TOUS ACCIDENTS"
          tempTotalValuseformules.totalDamageAccidentVisible = true;
          tempTotalValuseformules.totalDamageAccident = objInfo.amount;

          tempTotalValuseformules.totalDamageAccidentobligatoire = true;

          tempTotalValuseformules.totalDamageAccidentChecked =
            tempTotalValuseformules.totalDamageAccidentobligatoire;
        } else if (objInfo.refs === "G-004") {
          // "AFP JUMELÉE"
          tempTotalValuseformules.totalAFPVisible = true;
          tempTotalValuseformules.totalAFP = objInfo.amount;

          tempTotalValuseformules.totalAFPobligatoire = true;

          tempTotalValuseformules.totalAFPChecked =
            tempTotalValuseformules.totalAFPobligatoire;
        } else if (objInfo.refs === "G-006") {
          // "VOL ACCESSOIRES SD"
          tempTotalValuseformules.totalSDAcesVisible = true;
          tempTotalValuseformules.totalSDAces = objInfo.amount;

          tempTotalValuseformules.totalSDAcesobligatoire = true;
          tempTotalValuseformules.totalSDAcesChecked =
            tempTotalValuseformules.totalSDAcesobligatoire;
        }
      }
    }
    return tempTotalValuseformules;
  }

  AutoQuoteCalc(value: CalcInputsMotor) {
    this.inputsMotor = value.inputsMotor;
    this.autoCalculation = true;
    return this.apiService
      ._post<
        CalcInputsMotor,
        UnderwriterMotor
      >(`${this.endPointQuote}/CalcQuoteMotors`, value)
      .pipe(map((responses: UnderwriterMotor) => responses));
  }

  postNewAutoQuoteCalc(data: NewAutoQuoteCalcMotorDto) {
    this.autoCalculation = true;
    return this.apiService
      ._post<
        NewAutoQuoteCalcMotorDto,
        NewAutoQuotationResp
      >(`${this.endPointQuote}/CalcQuoteMotorsV2`, data)
      .pipe(map((responses: NewAutoQuotationResp) => responses));
  }

  // set setAutoQuoteCalc(value: NewAutoQuotationResp) {
  //   this.newAutoQuotationResp = value;
  // }

  // get getAutoQuoteCalc() {
  //   return this.newAutoQuotationResp;
  // }

  setAutoQuoteCalcFormulaValues() {
    if (this.underwriterMotor?.offer) {
      for (const item of this.underwriterMotor.offer.formules) {
        if (item.formula === "PACK MINI") {
          this.formulesMotorSimpleThirdParty = item;
          this.bSimpleThirdparty = true;
        }
        if (item.formula === "TIERS SIMPLES") {
          this.formulesMotorSimpleThirdParty = item;
          this.bSimpleThirdparty = true;
        }
        if (item.formula === "TIERS COMPLET") {
          this.formulesMotorThirdPartyFull = item;
          this.bThirdpartyFull = true;
        }
        if (item.formula === "DOMMAGES TOUS ACCIDENTS") {
          this.formulesMotorAllRisk = item;
          this.bAllrisk = true;
        }
      }
    }
    this.motorAccessory = this.underwriterMotor?.accessory;
  }

  setAutoQuoteCalc(value: UnderwriterMotor, isAuto: boolean) {
    this.underwriterMotor = value;
    this.autoCalculation = isAuto;
  }

  getAutoQuoteCalc() {
    return this.underwriterMotor;
  }

  setVechleoptions(formules: FormulesMotor) {
    const teptotalValuseVechleoptions: MotorTotalValuseVechleoptions = {
      replacevehicle: false,
      ConventionalValue: false,
      eqlvalent: false,
    };

    if (
      formules?.vehiculeOption !== null &&
      formules?.vehiculeOption?.length !== 0
    ) {
      for (const objInfo of formules.vehiculeOption) {
        if (objInfo.refs == "VR-010" || objInfo.refs == "VQ-010") {
          // "VÉHICULE DE REMPLACEMENT")
          teptotalValuseVechleoptions.replacevehicle = true;
        } else if (objInfo.refs == "VR-011" || objInfo.refs == "VQ-011") {
          // "VÉHICULE ÉQUIVALENT");
          teptotalValuseVechleoptions.eqlvalent = true;
        } else if (objInfo.refs == "VR-012" || objInfo.refs == "VQ-012") {
          //"VALEUR CONVENTIONNELLES")
          teptotalValuseVechleoptions.ConventionalValue = true;
        }
      }
    }
    this.totalValuseVechleoptions = teptotalValuseVechleoptions;
    return this.totalValuseVechleoptions;
  }

  hideZenBbtn(dmcValue: string) {
    const dmcValuedatetime = this.commonService.stringToDate(
      dmcValue,
      "yyyy-MM-dd",
      "-",
    );
    const currentdateTime = new Date();
    const time = currentdateTime.getTime() - dmcValuedatetime.getTime();
    const iDatedifference = Math.ceil(time / (1000 * 3600 * 24));
    if (iDatedifference > 1825) {
      //1825=5 years
      return false;
    }
    return true;
  }
  setAssistance(formules: FormulesMotor, dmcValue: string) {
    const temptotalValueAssitance: MotorTotalValuseAssistance = {
      totalRescue: true,
      totalOxygen: false,
      totalZen: false,
      totalRelax: false,
      totalRescueamount: 0,
      totalOxygenamount: 0,
      totalZenamount: 0,
      totalRelaxamount: 0,
    };
    if (formules.assistance.length !== 0) {
      for (const objInfo of formules.assistance) {
        if (
          objInfo.refs === "ASSIST-001" ||
          objInfo.assistance === "ASSISTANCE SECOURS"
        ) {
          //"ASSISTANCE SECOURS")
          temptotalValueAssitance.totalRescue = true;
          temptotalValueAssitance.totalRescueamount = objInfo.mttc;
        } else if (
          objInfo.refs === "ASSIST-002" ||
          objInfo.assistance === "ASSISTANCE OXYGÈNE"
        ) {
          // "ASSISTANCE OXYGÈNE")
          temptotalValueAssitance.totalOxygen = true;
          temptotalValueAssitance.totalOxygenamount = objInfo.mttc;
        } else if (
          objInfo.refs === "ASSIST-003" ||
          objInfo.assistance === "ASSISTANCE ZEN"
        ) {
          // "ASSISTANCE ZEN")
          temptotalValueAssitance.totalZen = this.hideZenBbtn(dmcValue);
          temptotalValueAssitance.totalZenamount = objInfo.mttc;
        } else if (
          objInfo.refs === "ASSIST-004" ||
          objInfo.assistance === "ASSISTANCE RELAX"
        ) {
          //"ASSISTANCE RELAX")
          temptotalValueAssitance.totalRelax = true;
          temptotalValueAssitance.totalRelaxamount = objInfo.mttc;
        }
      }
    }
    this.totalValueAssitance = temptotalValueAssitance;
    return this.totalValueAssitance;
  }
  setGarenties(formules: FormulesMotor) {
    const tempTotalValuseformules: MotorTotalValuse = {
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
      totalAnticipatedAppealChecked: false,
      totalFireChecked: false,
      totalTheftChecked: false,
      totalBrokenGlassChecked: false,
      totalDamageAccidentChecked: false,
      totalAFPChecked: false,
      totalSDAcesChecked: false,
    };

    if (formules.garanties.length !== 0) {
      for (const objInfo of formules.garanties) {
        if (objInfo.refs === "G-001") {
          //"RESPONSABILITÉ CIVILE"
          tempTotalValuseformules.totalPublicLiabalityVisible = true;
          tempTotalValuseformules.totalPublicLiabality = objInfo.mttc;
          if (objInfo.obligatoire === 1) {
            tempTotalValuseformules.totalPublicLiabalityobligatoire = true;
          }
          tempTotalValuseformules.totalPublicLiabalityChecked =
            tempTotalValuseformules.totalPublicLiabalityobligatoire;
        } else if (objInfo.refs === "G-002") {
          //"DÉFENSE ET RECOURS"
          tempTotalValuseformules.totalDefenceVisible = true;
          tempTotalValuseformules.totalDefence = objInfo.mttc;

          if (objInfo.obligatoire === 1) {
            tempTotalValuseformules.totalDefenceobligatoire = true;
          }
          tempTotalValuseformules.totalDefenceChecked =
            tempTotalValuseformules.totalDefenceobligatoire;
        } else if (objInfo.refs === "G-003") {
          tempTotalValuseformules.totalAnticipatedAppealVisible = true;
          tempTotalValuseformules.totalAnticipatedAppeal = objInfo.mttc;

          if (objInfo.obligatoire === 1) {
            tempTotalValuseformules.totalAnticipatedAppealobligatoire = true;
          }
          tempTotalValuseformules.totalAnticipatedAppealChecked =
            tempTotalValuseformules.totalAnticipatedAppealobligatoire;
        } else if (objInfo.refs === "G-007") {
          // "VOL(VOL + VOL À MAIN ARMÉE)"
          tempTotalValuseformules.totalTheftVisible = true;
          tempTotalValuseformules.totalTheft = objInfo.mttc;

          if (objInfo.obligatoire === 1) {
            tempTotalValuseformules.totalTheftobligatoire = true;
          }
          tempTotalValuseformules.totalTheftChecked =
            tempTotalValuseformules.totalTheftobligatoire;
        } else if (objInfo.refs === "G-008") {
          //"INCENDIE"
          tempTotalValuseformules.totalFireVisible = true;
          tempTotalValuseformules.totalFire = objInfo.mttc;

          if (objInfo.obligatoire === 1) {
            tempTotalValuseformules.totalFireobligatoire = true;
          }
          tempTotalValuseformules.totalFireChecked =
            tempTotalValuseformules.totalFireobligatoire;
        } else if (objInfo.refs === "G-005") {
          // "BRIS DE GLACES"
          tempTotalValuseformules.totalBrokenGlassVisible = true;
          tempTotalValuseformules.totalBrokenGlass = objInfo.mttc;

          if (objInfo.obligatoire === 1) {
            tempTotalValuseformules.totalBrokenGlassobligatoire = true;
          }
          tempTotalValuseformules.totalBrokenGlassChecked =
            tempTotalValuseformules.totalBrokenGlassobligatoire;
        } else if (objInfo.refs === "G-009") {
          // "DOMMAGES TOUS ACCIDENTS"
          tempTotalValuseformules.totalDamageAccidentVisible = true;
          tempTotalValuseformules.totalDamageAccident = objInfo.mttc;

          if (objInfo.obligatoire === 1) {
            tempTotalValuseformules.totalDamageAccidentobligatoire = true;
          }
          tempTotalValuseformules.totalDamageAccidentChecked =
            tempTotalValuseformules.totalDamageAccidentobligatoire;
        } else if (objInfo.refs === "G-004") {
          // "AFP JUMELÉE"
          tempTotalValuseformules.totalAFPVisible = true;
          tempTotalValuseformules.totalAFP = objInfo.mttc;

          if (objInfo.obligatoire === 1) {
            tempTotalValuseformules.totalAFPobligatoire = true;
          }
          tempTotalValuseformules.totalAFPChecked =
            tempTotalValuseformules.totalAFPobligatoire;
        } else if (objInfo.refs === "G-006") {
          // "VOL ACCESSOIRES SD"
          tempTotalValuseformules.totalSDAcesVisible = true;
          tempTotalValuseformules.totalSDAces = objInfo.mttc;
          if (objInfo.obligatoire === 1) {
            tempTotalValuseformules.totalSDAcesobligatoire = true;
            tempTotalValuseformules.totalSDAcesChecked =
              tempTotalValuseformules.totalSDAcesobligatoire;
          }
        }
      }
    }
    this.TotalValuse = tempTotalValuseformules;
    return this.TotalValuse;
  }

  AutoQuoteSave(vlue: SaveMotorQutationReq) {
    const urls = environment.serverUrl + "api/Quote/SaveCustomerAutoQuotes";

    const response = this.http.post<SaveAutoQuoteCalcValuesResp>(urls, vlue);
    return response;
  }

  postNewAutoQuoteSave(value: SaveQoutAuto) {
    return this.apiService
      ._post<
        SaveQoutAuto,
        UnderwriterMotor
      >(`${this.endPointQuote}/SaveCustomerAutoQuotesV2`, value)
      .pipe(map((responses: UnderwriterMotor) => responses));
  }
}
