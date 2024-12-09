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
  SaveAutoQuoteCalcValuesResp,
  DevisMotorcycle,
  Motorcyclequotation,
  SaveMotorcycleQutationReq,
  NewAutoQuotationResp,
  NewFormules,
  NewGaranties,
  NewAssistance,
  SaveQuoteAutoDto,
  Offer,
  UnderwriterMotorObj,
  SelectedAsstandEq,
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
import {
  SaveQoutAuto,
  SaveQouteBuilder,
} from "&app/agent-modules/services/save-quote-builder.service";
import { DatePipe } from "@angular/common";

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

  newAutoQuotationResp: NewAutoQuotationResp = {
    periodicity: "YEARLY",
    annexeQuotationMotor: {
      profession: "FONCTIONNAIRE / SALARIÉ",
      motorPower: "10",
      energy: "ESSENCE",
      dmc: "2024-12-05",
      valeurNeuve: "16000000",
      valeurVenale: "12000000",
      numberSeats: "5 Place(s)",
      bonusCible: "0%",
      bonus: "0%",
      redComm: "35%",
      periodicity: "YEARLY",
      motorType: "PHYSIQUE",
      categorie: "401/412",
      nbrFormule:
        "04 FORMULES - [ BASIC - MEDIUM+ - PACK SUPREME - PACK SUPREME AVEC FRANCHISE ]",
      cotationNumber: "DP112287QAU",
    },
    offer: {
      formules: [
        {
          positionId: 0,
          formula: "PACK BASIC",
          premiumAnnualHT: 127661,
          feesAccessory: 5000,
          taxes: 19236,
          totalPremium: 151897,
          amountFGA: 2294,
          amountCEDEAO: 1000,
          premiumTotalPayer: 155191,
          garanties: [
            {
              id: 0,
              garantie: "RESPONSABILITÉ CIVILE",
              montant: 114693,
              obligatoire: 1,
            },
            {
              id: 1,
              garantie: "DEFENSE/RECOURS",
              montant: 5168,
              obligatoire: 1,
            },
            {
              id: 2,
              garantie: "RECOURS DES TIERS INCENDIE",
              montant: 0,
              obligatoire: 1,
            },
            {
              id: 3,
              garantie: "INDIVIDUEL CONDUCTEUR",
              montant: 7800,
              obligatoire: 1,
            },
            {
              id: 4,
              garantie: "AVANCE SUR RECOURS",
              montant: 975,
              obligatoire: 1,
            },
          ],
          assistance: [
            {
              id: 0,
              indexAA: true,
              assistance: "AVANTAGE",
              montant: 0,
              selectionnable: 0,
              refs: "ASSIST-001",
              mttc: 0,
            },
          ],
          soucrivableId: 1,
          soucrivable: "Soucrivable",
          codeFormule: "BASIC",
          primeRC: 114693,
        },

        {
          positionId: 1,
          formula: "PACK MEDIUM+",
          premiumAnnualHT: 323036,
          feesAccessory: 5000,
          taxes: 47565,
          totalPremium: 375601,
          amountFGA: 2294,
          amountCEDEAO: 1000,
          premiumTotalPayer: 378895,
          garanties: [
            {
              id: 0,
              garantie: "RESPONSABILITÉ CIVILE",
              montant: 114693,
              obligatoire: 1,
            },
            {
              id: 1,
              garantie: "DEFENSE/RECOURS",
              montant: 5168,
              obligatoire: 1,
            },
            {
              id: 2,
              garantie: "RECOURS DES TIERS INCENDIE",
              montant: 0,
              obligatoire: 1,
            },
            {
              id: 3,
              garantie: "INDIVIDUEL CONDUCTEUR",
              montant: 7800,
              obligatoire: 1,
            },
            {
              id: 4,
              garantie: "AVANCE SUR RECOURS",
              montant: 975,
              obligatoire: 1,
            },
            {
              id: 5,
              garantie: "INCENDIE",
              montant: 31200,
              obligatoire: 1,
            },
            {
              id: 6,
              garantie: "VOL + VOL A MAINS ARMEES",
              montant: 117000,
              obligatoire: 1,
            },
            {
              id: 7,
              garantie: "VOL DES ACCESSOIRES (lève-vitres)",
              montant: 15000,
              obligatoire: 1,
            },
            {
              id: 8,
              garantie: "BRIS DE GLACES",
              montant: 31200,
              obligatoire: 1,
            },
          ],
          assistance: [
            {
              id: 0,
              indexAA: true,
              assistance: "AVANTAGE",
              montant: 0,
              selectionnable: 0,
              refs: "ASSIST-001",
              mttc: 0,
            },
            {
              id: 1,
              indexAA: false,
              assistance: "CONFORT",
              montant: 33188,
              selectionnable: 1,
              refs: "ASSIST-002",
              mttc: 38000,
            },
          ],
          soucrivableId: 1,
          soucrivable: "Soucrivable",
          codeFormule: "MEDIUM",
          primeRC: 114693,
        },
        {
          positionId: 2,
          formula: "PACK SUPREME",
          premiumAnnualHT: 8643005,
          feesAccessory: 5000,
          taxes: 1253961,
          totalPremium: 9901966,
          amountFGA: 2294,
          amountCEDEAO: 1000,
          premiumTotalPayer: 9905260,
          garanties: [
            {
              id: 0,
              garantie: "RESPONSABILITÉ CIVILE",
              montant: 114693,
              obligatoire: 1,
            },
            {
              id: 1,
              garantie: "DEFENSE/RECOURS",
              montant: 5168,
              obligatoire: 1,
            },
            {
              id: 2,
              garantie: "RECOURS DES TIERS INCENDIE",
              montant: 0,
              obligatoire: 1,
            },
            {
              id: 3,
              garantie: "INDIVIDUEL CONDUCTEUR",
              montant: 7800,
              obligatoire: 1,
            },
            {
              id: 4,
              garantie: "AVANCE SUR RECOURS",
              montant: 975,
              obligatoire: 1,
            },
            {
              id: 5,
              garantie: "INCENDIE",
              montant: 31200,
              obligatoire: 1,
            },
            {
              id: 6,
              garantie: "VOL + VOL A MAINS ARMEES",
              montant: 117000,
              obligatoire: 1,
            },
            {
              id: 7,
              garantie: "VOL DES ACCESSOIRES (lève-vitres)",
              montant: 15000,
              obligatoire: 1,
            },
            {
              id: 8,
              garantie: "BRIS DE GLACES",
              montant: 31200,
              obligatoire: 1,
            },
            {
              id: 9,
              garantie: "TIERCE COMPLETE",
              montant: 8319969,
              obligatoire: 1,
            },
          ],
          assistance: [
            {
              id: 0,
              indexAA: true,
              assistance: "AVANTAGE",
              montant: 0,
              selectionnable: 0,
              refs: "ASSIST-001",
              mttc: 0,
            },
            {
              id: 1,
              indexAA: false,
              assistance: "RELAX",
              montant: 48035,
              selectionnable: 1,
              refs: "ASSIST-003",
              mttc: 55000,
            },
            {
              id: 2,
              indexAA: false,
              assistance: "LIBERTE",
              montant: 69869,
              selectionnable: 1,
              refs: "ASSIST-004",
              mttc: 80000,
            },
          ],
          soucrivableId: 1,
          soucrivable: "Soucrivable",
          codeFormule: "SUPREME1",
          primeRC: 114693,
        },
        {
          positionId: 3,
          formula: "PACK SUPREME AVEC FRANCHISE",
          premiumAnnualHT: 6979017,
          feesAccessory: 5000,
          taxes: 1012682,
          totalPremium: 7996699,
          amountFGA: 2294,
          amountCEDEAO: 1000,
          premiumTotalPayer: 7999993,
          garanties: [
            {
              id: 0,
              garantie: "RESPONSABILITÉ CIVILE",
              montant: 114693,
              obligatoire: 1,
            },
            {
              id: 1,
              garantie: "DEFENSE/RECOURS",
              montant: 5168,
              obligatoire: 1,
            },
            {
              id: 2,
              garantie: "RECOURS DES TIERS INCENDIE",
              montant: 0,
              obligatoire: 1,
            },
            {
              id: 3,
              garantie: "INDIVIDUEL CONDUCTEUR",
              montant: 7800,
              obligatoire: 1,
            },
            {
              id: 4,
              garantie: "AVANCE SUR RECOURS",
              montant: 975,
              obligatoire: 1,
            },
            {
              id: 5,
              garantie: "INCENDIE",
              montant: 31200,
              obligatoire: 1,
            },
            {
              id: 6,
              garantie: "VOL + VOL A MAINS ARMEES",
              montant: 117000,
              obligatoire: 1,
            },
            {
              id: 7,
              garantie: "VOL DES ACCESSOIRES (lève-vitres)",
              montant: 15000,
              obligatoire: 1,
            },
            {
              id: 8,
              garantie: "BRIS DE GLACES",
              montant: 31200,
              obligatoire: 1,
            },
            {
              id: 9,
              garantie: "TIERCE COMPLETE",
              montant: 6655981,
              obligatoire: 1,
            },
          ],
          assistance: [
            {
              id: 0,
              indexAA: true,
              assistance: "AVANTAGE",
              montant: 0,
              selectionnable: 0,
              refs: "ASSIST-001",
              mttc: 0,
            },
            {
              id: 1,
              indexAA: false,
              assistance: "RELAX",
              montant: 48035,
              selectionnable: 1,
              refs: "ASSIST-003",
              mttc: 55000,
            },
            {
              id: 2,
              indexAA: false,
              assistance: "LIBERTE",
              montant: 69869,
              selectionnable: 1,
              refs: "ASSIST-004",
              mttc: 80000,
            },
          ],
          soucrivableId: 1,
          soucrivable: "Soucrivable",
          codeFormule: "SUPREME2",
          primeRC: 114693,
        },
      ],
    },
  };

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
  // = {
  //   periodicity: "",
  //   effectiveDate: "",
  //   formulaType: 0,
  //   productType: 0,
  //   customerEmail: "",

  //   annexeQuotationMotor: this.annexeQuotationMotor,
  //   selectedAsstandEq: this.selectedAsstandEq,
  //   underwriterMotorObj: UnderwriterMotorObj;
  //   underwriterMotorUserSelectedObj: UnderwriterMotorObj;
  //   offer: Offer;
  // };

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

  assistanceType: number;
  assistanceSelected: NewAssistance;

  constructor(
    private QuoteCalcAutoService: NonlifeQuoteCalcAutoService,
    private customerShareService: CustomerShareService,
    private quoteServiceService: QuoteServiceService,
    private basicLoaderService: BasicLoaderService,
    public formateNumbeService: FormateNumbeService,
    private _dialogService: DialogService,
    private datepipe: DatePipe,
  ) {
    this.newAssistanceFormulas = this.newAutoQuotationResp.offer.formules;
    const firstAssistanceFormula = this.newAssistanceFormulas[0].formula;
    this.currentAssistanceFormulas = this.handleCurrenteAssistanceFormulasFound(
      firstAssistanceFormula,
    );
    this.totalAmount = this.currentAssistanceFormulas.premiumTotalPayer;
    this.newGarantiesAuto = this.currentAssistanceFormulas.garanties;
    this.newTypesAssistance = this.currentAssistanceFormulas.assistance;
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
    this.assistanceType = newAssistance.id;
    this.assistanceSelected = newAssistance;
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

    // Loop through the totalValuesToCheck array to calculate total amount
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
    this.prepareAutoQuotationRequest(customerEmail);

    if (this.isAutoCalculate) {
      this.prepareAutoQuotationRequest(customerEmail);
      this.handleQuotationSave(() =>
        this.QuoteCalcAutoService.postNewAutoQuoteSave(
          this.saveMotorQutationReq,
        ),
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

  private prepareAutoQuotationRequest(customerEmail: string): void {
    console.log("customerEmail", customerEmail);

    const autoSubscriptionForms = this.getAutoSubscriptionForms();
    const selectedAsstandEq = this.createSelectedAssistanceEquipment();
    const offer = this.createOffer();
    const underwriterMotorObj = this.createUnderwriterMotorObject(offer);
    const effectiveDate = this.formatEffectiveDate(
      autoSubscriptionForms.effdateFormControl,
    );
    const quoteData = this.buildSaveQuoteData(
      effectiveDate,
      selectedAsstandEq,
      underwriterMotorObj,
      offer,
    );

    console.log("saveQouteAutoData", quoteData);
  }

  private getAutoSubscriptionForms(): any {
    return this.quoteAutoForms.value.autoSubscriptionForms;
  }

  private createSelectedAssistanceEquipment(): any {
    return {
      vehiclEquilant: true,
      replacemnetVehicle: true,
      conventionalValue: true,
      asstnceSelectedType: this.assistanceType ?? 0,
    };
  }

  private createOffer(): any {
    const defaultGarantie = {
      id: 0,
      garantie: "",
      montant: 0,
      obligatoire: 0,
      indexGarOP: true,
      refs: "string",
      mttc: 0,
      mtax: 0,
    };

    const defaultAssistance = {
      id: 0,
      indexAA: true,
      assistance: "",
      montant: 0,
      selectionnable: 0,
      refs: "",
      mttc: 0,
      mtax: 0,
    };

    const defaultVehiculeOption = {
      id: 0,
      indexVE: true,
      libelle: "string",
      amount: 0,
      selectable: 0,
      refs: "string",
      mttc: 0,
      mtax: 0,
    };

    return {
      formules: [
        {
          garanties: [defaultGarantie],
          assistance: [defaultAssistance],
          vehiculeOption: [defaultVehiculeOption],
          soucrivable: "string",
          soucrivableId: 0,
          primeRC: 0,
          premiumTotalPayer: 0,
          amountCEDEAO: 0,
          amountFGA: 0,
          taxes: 0,
          contributingAccessory: 0,
          feesAccessory: 0,
          premiumAnnualHT: 0,
          formula: "string",
          positionId: 0,
          totalPremium: 0,
        },
      ],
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
          garanties: this.currentAssistanceFormulas?.garanties ?? [],
          assistance: this.currentAssistanceFormulas?.assistance ?? [],
          soucrivableId: this.currentAssistanceFormulas?.soucrivableId ?? 0,
          soucrivable: this.currentAssistanceFormulas?.soucrivable ?? "",
          primeRC: this.currentAssistanceFormulas?.primeRC ?? 0,
          contributingAccessory: "",
          vehiculeOption: [this.assistanceSelected ?? {}],
          codeFormule: this.currentAssistanceFormulas?.codeFormule ?? "",
        },
      ],
    };
  }

  private createUnderwriterMotorObject(offer: any): any {
    return {
      periodicity: this.newAutoQuotationResp?.periodicity ?? 0,
      annexeQuotationMotor:
        this.newAutoQuotationResp?.annexeQuotationMotor ?? "",
      offer,
    };
  }

  private formatEffectiveDate(date: Date): string | null {
    return this.datepipe.transform(date, "dd/MM/yyyy");
  }

  private buildSaveQuoteData(
    effectiveDate: string | null,
    selectedAsstandEq: SelectedAsstandEq,
    underwriterMotorObj: UnderwriterMotorObj,
    offer: Offer,
  ): SaveQoutAuto {
    return new SaveQouteBuilder()
      .setCustomerEmail(this.getCustomerEmail())
      .setEffectiveDate(effectiveDate)
      .setProductType(0)
      .setFormulaType(this.currentAssistanceFormulas?.positionId ?? 0)
      .setAnnexeQuotationMotor(this.newAutoQuotationResp?.annexeQuotationMotor)
      .setPeriodicity(this.newAutoQuotationResp?.periodicity ?? "")
      .setSelectedAsstandEq(selectedAsstandEq)
      .setUnderwriterMotorObj(underwriterMotorObj)
      .setUnderwriterMotorUserSelectedObj(underwriterMotorObj)
      .setOffer(offer)
      .getResult();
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
