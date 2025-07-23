import { Errors } from "./commonDS";
import { PeriodicityNonLife } from "./subscriptionDS";

export interface ApaQuoteCalcReq {
  customerEmail: string;
  agentEmail: string;
  inputsAPAObj: InputsAPA;
}

export interface InputsAPA {
  categorySP: SocioProfessionalCategory;
  deathCapital: number;
  disabilityCapital: number;
  medicalFees: number;
  email: string;
  dateofBirth: string;
  effectiveDate: string;
  mainActivity: string;
  sportPratice: boolean;
  manualWork: boolean;
  historiqueCouverture: boolean;
  resiliationContrat: boolean;
  raisonresiliation: string;
}

export enum SocioProfessionalCategory {
  CLASS1,
  CLASS2,
  CLASS3,
  CLASS4,
  CLASS5,
  CLASS6,
}

export interface ApaQuoteCalcResp {
  categorySP: string;
  classSP: string;
  deathCapital: number;
  disabilityCapital: number;
  medicalFees: number;
  deathPremium: number;
  permanentDisabilityPremium: number;
  medicalExpensesPremium: number;
  annualPremium: number;
  accessoryCompany: number;
  tax: number;
  premiumPaid: number;
  effectiveDate: string;
  endDate: string;
  cotationNumber: string;
  ageSouscripteur: string;
}

export enum ReasonForAPAInsuCancelation {
  DEFAULT = 0,
  RAISON1 = 1,
  RAISON2 = 2,
  RAISON3 = 3,
  RAISON4 = 4,
  RAISON5 = 5,
}

export interface SaveApaQuoteCalcValuesReq {
  customerEmail: string;
  tarificateurAPAObj: TarificateurAPA;
  apaQuoteCalcReqObj: ApaQuoteCalcReq;
}

export interface TarificateurAPA {
  categorySP: string;
  classSP: string;
  deathCapital: number;
  disabilityCapital: number;
  medicalFees: number;
  deathPremium: number;
  permanentDisabilityPremium: number;
  medicalExpensesPremium: number;
  annualPremium: number;
  accessoryCompany: number;
  tax: number;
  premiumPaid: number;
  effectiveDate: string;
  endDate: string;
  cotationNumber: string;
  ageSouscripteur: string;
}

export interface SaveApaQuoteCalcValuesResp {
  quoteID: number;
  apiStatus: boolean;
  apiErrorDtls: Errors;
}

export class CalcInputsMotor {
  customerEmail: string;
  inputsMotor: InputsMotor = {
    profession: "",
    email: "",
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
}

export interface InputsMotor {
  profession: string;
  energie: string;
  motorPower: string;
  legalQuality: string;
  email?: string;
  dmc: string;
  valeurNeuve: number;
  valeurVenale: number;
  numberSeats: number;
  typeClient: string;
  seniority: string;
  periodicity: number;
  effectiveDate: string;
  authorClaim: string;
  energy?: string;
  bonus?: string;
  redComm?: string;
  motorType?: number;
  categorie?: string;
  nbrFormule?: string;
  cotationNumber?: string;
}

export enum MotorPower {
  P0_FUEL,
  P1_FUEL,
  P2_FUEL,
  P3_FUEL,
  P4_FUEL,
  P5_FUEL,
  P6_FUEL,
  P7_FUEL,
  P8_FUEL,
  P9_FUEL,
  P10_FUEL,
  P11_FUEL,
  P12_FUEL,
  PMG1_GASOLINE,
  PMG2_GASOLINE,
  PMG3_GASOLINE,
  PMG4_GASOLINE,
  PMG5_GASOLINE,
  PMG6_GASOLINE,
  PMG7_GASOLINE,
  PMG8_GASOLINE,
  PMG9_GASOLINE,
  PMG10_GASOLINE,
}

export enum MotorPowerGASOLINE {
  PMG1_GASOLINE,
  PMG2_GASOLINE,
  PMG3_GASOLINE,
  PMG4_GASOLINE,
  PMG5_GASOLINE,
  PMG6_GASOLINE,
  PMG7_GASOLINE,
  PMG8_GASOLINE,
  PMG9_GASOLINE,
  PMG10_GASOLINE,
}

export interface UnderwriterMotor {
  periodicity: number;
  annexeQuotationMotor: InfoQuotationMotor;
  offer: OfferMotor;
  accessory: MotorAccessory[];
  garantie2roues?: WarrantyMotor[];
}
export enum MotorType {
  PHYSIQUE,
  MORALE,
}
export interface InfoQuotationMotor {
  profession: string;
  motorPower: string;
  energy: string;
  dmc: string;
  valeurNeuve: number;
  valeurVenale: number;
  numberSeats: string;
  bonus: string;
  redComm: string;
  periodicity: PeriodicityNonLife;
  motorType: MotorType;
  categorie: string;
  nbrFormule: string;
  cotationNumber: string;
}

export interface OfferMotor {
  formules: FormulesMotor[];
}

export interface FormulesMotor {
  positionId: number;
  formula: string;
  premiumAnnualHT: number;
  feesAccessory: number;
  contributingAccessory: number;
  taxes: number;
  totalPremium: number;
  amountFGA: number;
  amountCEDEAO: number;
  premiumTotalPayer: number;
  primeRC: number;
  soucrivableId: number;
  soucrivable: string;
  garanties: WarrantyMotor[];
  assistance: AssistanceMotor[];
  vehiculeOption: EquivalentMotor[];
}

export interface WarrantyMotor {
  id: number;
  garantie: string;
  montant: number;
  obligatoire: number;
  indexGarOP: boolean;
  refs: string;
  mttc: number;
  mtax: number;
}

export interface MotorAccessory {
  from: string;
  begin: number;
  end: number;
  fees: number;
}

export interface AssistanceMotor {
  id: number;
  indexAA: boolean;
  assistance: string;
  montant: number;
  selectionnable: number;
  refs: string;
  mttc: number;
  mtax: number;
}

export interface EquivalentMotor {
  id: number;
  indexVE: boolean;
  libelle: string;
  amount: number;
  selectable: number;
  refs: string;
  mttc: number;
  mtax: number;
}

export interface MotorTotalValuse {
  totalPayPremium: number;
  totalPublicLiabality: number;
  totalPublicLiabalityobligatoire: boolean;
  totalPublicLiabalityVisible: boolean;
  totalDefence: number;
  totalDefenceobligatoire: boolean;
  totalDefenceVisible: boolean;
  totalFire: number;
  totalFireobligatoire: boolean;
  totalFireVisible: boolean;
  totalTheft: number;
  totalTheftobligatoire: boolean;
  totalTheftVisible: boolean;
  totalBrokenGlass: number;
  totalBrokenGlassobligatoire: boolean;
  totalBrokenGlassVisible: boolean;
  totalDamageAccident: number;
  totalDamageAccidentobligatoire: boolean;
  totalDamageAccidentVisible: boolean;
  totalAnticipatedAppeal: number;
  totalAnticipatedAppealobligatoire: boolean;
  totalAnticipatedAppealVisible: boolean;
  totalAFP: number;
  totalAFPobligatoire: boolean;
  totalAFPVisible: boolean;
  totalSDAces: number;
  totalSDAcesobligatoire: boolean;
  totalSDAcesVisible: boolean;

  totalPublicLiabalityChecked: boolean;
  totalDefenceChecked: boolean;
  totalFireChecked: boolean;
  totalTheftChecked: boolean;
  totalBrokenGlassChecked: boolean;
  totalDamageAccidentChecked: boolean;
  totalAnticipatedAppealChecked: boolean;
  totalAFPChecked: boolean;
  totalSDAcesChecked: boolean;
}
export interface MotorTotalValuseAssistance {
  totalRescue: boolean;
  totalOxygen: boolean;
  totalZen: boolean;
  totalRelax: boolean;
  totalRescueamount: number;
  totalOxygenamount: number;
  totalZenamount: number;
  totalRelaxamount: number;
}

export interface MotorTotalValuseVechleoptions {
  replacevehicle: boolean;
  ConventionalValue: boolean;
  eqlvalent: boolean;
}

export interface SaveAutoQuoteCalcValuesResp {
  quoteID: number;
  apiStatus: boolean;
  apiErrorDtls: Errors;
  quoteAutoKey?: number;
  custumerID?: number;
}

export interface SaveMotorQutationReq {
  customerEmail: string;
  producttype: MotorProductType;
  formulatype: MotorFormulaType;
  plancode: number;
  TotalPayPremium: number;
  inputsMotor: InputsMotor;
  selectedGaranties: GarantiesSelected;
  selectedAsstandEq: AsstandEqSelected;
  underwriterMotorObj: UnderwriterMotor;
  underwriterMotorUserSelectedObj: UnderwriterMotor;
}

export interface AsstandEqSelected {
  vehiclEquilant: boolean;
  replacemnetVehicle: boolean;
  conventionalValue: boolean;
  asstnceSelectedType: MotorAssistanceType;
}

export enum MotorFormulaType {
  AllRisk,
  SimpleThird,
  FullThird,
}

export enum MotorAssistanceType {
  Rescue,
  Oxygen,
  Zen,
  Relax,
}

export enum MotorProductType {
  Motor,
  Motorcycle,
}

export interface GarantiesSelected {
  publicliability: boolean;
  defenseandAppeals: boolean;
  fire: boolean;
  theft: boolean;
  brokenGlass: boolean;
  sDAccessoryFlight: boolean;
  anticipatedAppeal: boolean;
  aFPTwin: boolean;
  damageFromAccidents: boolean;
}
export interface CalcInputsMotorcycle {
  customerEmail: string;
  inputsMotorcycle: InputsMotorcycle;
}

export interface InputsMotorcycle {
  profession: string;
  cylinder: string;
  typeClient: string;
  periodicity: number;
  seniority: string;
  effectiveDate: string;
  authorClaim: string;
}

export interface InputsMotorcycleDto {
  email: string;
  profession: string;
  cylinder: string;
  typeClient: string;
  periodicity: string;
  seniority: string;
  effectiveDate: string;
  authorClaim: string;
}

export interface Motorcyclequotation {
  garantie2roues: Garantie2roues[];
  annexeQuotationMotorcycle: DevisMotorcycle;
  formula: string;
  typeClient: string;
  premiumAnnualHT: number;
  feesAccessory: number;
  contributingAccessory: number;
  taxes: number;
  totalPremium: number;
  amountFGA: number;
  premiumTotalPayer: number;
  cotationNumber: string;
  nombreMois: string;
  primeRC: number;
  periodicity: PeriodicityNonLife;
}

export interface Garantie2roues {
  acronym: string;
  amount: number;
  guarantee: string;
  refs: string;
}

export interface DevisMotorcycle {
  bonus: string;
  cylinder: string;
  profession: string;
  redComm: string;
}
export interface SaveMotorcycleQutationReq {
  customerEmail: string;
  producttype: MotorProductType;
  formulatype: MotorFormulaType;
  plancode: number;
  totalPayPremium: number;
  inputsMotorcycle: InputsMotorcycle;
  motorcyclequotationObj: Motorcyclequotation;
}
export interface ViewAutoQuoteResp {
  effectiveData?: string;
  formulaCode?: string;
  assistanceCode?: string;
  plancode: number;
  totalPayPremium: number;
  inputsMotor: InputsMotor;
  infoQuotationMotor?: InputsMotor;
  selectedGaranties: GarantiesSelected;
  newFormolaAutoMoto: NewFormolaAutoMoto;
  selectedAsstandEq: AsstandEqSelected;
  apistatus: boolean;
  apiErrorDtls: Errors;
  formulatype: MotorFormulaType;
  formule?: FormulesMotor;
}

export interface NewGaranties {
  id: number;
  garantie: string;
  montant: number;
  obligatoire: true;
}

export interface NewAssistance {
  id: number;
  indexAA: boolean;
  assistance: string;
  montant: number;
  selectionnable: boolean | number;
  refs: string;
  mttc: number;
}

export interface NewFormolaAutoMoto {
  positionId: number;
  formula: string;
  premiumAnnualHT: number;
  feesAccessory: number;
  taxes: number;
  totalPremium: number;
  amountFGA: number;
  amountCEDEAO: number;
  premiumTotalPayer: number;
  garanties: NewGaranties[];
  assistance: NewAssistance[];
  soucrivableId: number;
  soucrivable: string;
  codeFormule: string;
  primeRC: number;
  commission: null;
}

export interface NewInputsMotor {
  profession: string;
  energie: string;
  puissance: string;
  legalQuality: string;
  dmc: string;
  valeurNeuve: string;
  valeurVenale: string;
  nbrePlace: string;
  typeClient: string;
  seniority: string;
  periodicity: string;
  effectiveDate: string;
  authorClaim: string;
  email: string;
  protectionGPS: string;
  toitPanoramique: string;
  vtc: string;
}

export interface NewViewAutoQuoteResp {
  plancode: number;
  totalPayPremium: number;
  formulatype: number;
  formulaCode: string;
  effectiveData: string;
  newFormolaAutoMoto: NewFormolaAutoMoto;
  assistanceCode: string;
  inputsMotor: NewInputsMotor;
  infoQuotationMotor: InfoQuotationMotor;
  apistatus: boolean;
  apiErrorDtls: Errors;
}

export interface ViewMotorcycleQuoteResp {
  saveMotorcycleQutationIbj: SaveMotorcycleQutationReq;
  apistatus: boolean;
  apiErrorDtls: Errors;
}

export enum MEDICAL_EXPENSE {
  PERCENTAGE = 10,
  MAX_AMOUNT = 10000000,
  MAX_DEATH_VALUE = 1000000,
}

export interface NewAutoQuoteCalcMotorDto {
  legalQuality: string;
  profession: string;
  energie: string;
  puissance: number;
  nbrePlace: number;
  dmc: string;
  valeurNeuve: number;
  valeurVenale: number;
  typeClient: string;
  seniority: string;
  periodicity: string;
  effectiveDate: string;
  authorClaim: string;
  email: string;
  vtc: string;
  toitPanoramique: string;
  protectionGPS: string;
}

export enum ASSISTANCE_FORMULAS {
  PACK_MINI = "PACK MINI",
  PACK_BASIC = "PACK BASIC",
  PACK_MEDIUM = "PACK MEDIUM",
  PACK_SUPPREME = "PACK SUPPREME",
  PACK_SUPPREME2 = "PACK SUPPREME2",
}

export type AssistanceFormulas = keyof ASSISTANCE_FORMULAS;

export interface NewAutoQuoteInputsMotor {
  legalQuality: string;
  profession: string;
  energie: string;
  puissance: number;
  nbrePlace: number;
  dmc: string;
  valeurNeuve: number;
  valeurVenale: number;
  typeClient: string;
  seniority: string;
  periodicity: string;
  effectiveDate: string;
  authorClaim: string;
  email: string;
  vtc: string;
  toitPanoramique: string;
  protectionGPS: string;
}

export interface NewAutoQuotationResp {
  periodicity: string;
  annexeQuotationMotor: NewAnnexeQuotationMotor;
  offer: NewOffres;
}

export interface NewAnnexeQuotationMotor {
  profession: string;
  motorPower: string;
  energy: string;
  dmc: string;
  valeurNeuve: string;
  valeurVenale: string;
  numberSeats: string;
  bonusCible: string;
  bonus: string;
  redComm: string;
  periodicity: string;
  motorType: string;
  categorie: string;
  nbrFormule: string;
  cotationNumber: string;
}

export interface NewOffres {
  formules: NewFormules[];
}

export interface NewFormules {
  positionId: number;
  formula: string;
  premiumAnnualHT: number;
  feesAccessory: number;
  taxes: number;
  totalPremium: number;
  amountFGA: number;
  amountCEDEAO: number;
  premiumTotalPayer: number;
  garanties: NewGaranties[];
  assistance: NewAssistance[];
  soucrivableId: number;
  soucrivable: string;
  codeFormule: string;
  primeRC: number;
}

export interface AutoSubscriptionForms {
  contlengthFormControl: number;
  noseatFormControl: number;
  newvalFormControl: string;
  marktvalFormControl: string;
  accdntFormControl: string;
  firstuseFormControl: Date;
  effdateFormControl: Date;
}

export interface HasSucceFullData {
  isSaved: boolean;
  isAutoCalculate: boolean;
}

export interface AnnexeQuotationMotor {
  profession: string;
  motorPower: string;
  energy: string;
  dmc: string;
  valeurNeuve: string | number;
  valeurVenale: string | number;
  numberSeats: string;
  bonusCible?: string;
  bonus: string;
  redComm: string;
  motorType: string | number;
  categorie: string;
  nbrFormule: string;
  cotationNumber: string;
}

export interface Assistance {
  id: number;
  indexAA: boolean;
  assistance: string;
  montant: number;
  selectionnable: boolean | number;
  refs: string;
  mttc: number;
  mtax?: number;
}

export interface Garantie {
  id: number;
  garantie: string;
  montant: number;
  obligatoire: boolean | number;
  indexGarOP?: boolean;
  refs: string;
  mttc: number;
  mtax?: number;
  garantieName?: string;
}

export interface VehiculeOption {
  id: number;
  indexVE: boolean;
  libelle: string;
  amount: number;
  selectable: boolean | number;
  refs: string;
  mttc: number;
  mtax?: number;
}

export interface Formule {
  positionId: number;
  formula: string;
  premiumAnnualHT: number;
  feesAccessory: number;
  taxes: number;
  totalPremium: number;
  amountFGA: number;
  amountCEDEAO: number;
  premiumTotalPayer: number;
  garanties: Garantie[];
  assistance: Assistance[];
  soucrivableId: number;
  soucrivable: string;
  primeRC: number;
  contributingAccessory?: number;
  vehiculeOption?: VehiculeOption[];
  codeFormule?: string;
}

export interface Offer {
  formules: Formule[];
  newFormules?: NewFormules[];
}

export interface SelectedAsstandEq {
  vehiclEquilant: boolean;
  replacemnetVehicle: boolean;
  conventionalValue: boolean;
  asstnceSelectedType: number;
}

export interface UnderwriterMotorObj {
  periodicity: string;
  annexeQuotationMotor: AnnexeQuotationMotor;
  offer: Offer;
}

export interface NewUnderwriterMotorObj {
  periodicity: string;
  annexeQuotationMotor: AnnexeQuotationMotor;
  offer: Offer;
}

export interface SaveQuoteAutoDto {
  periodicity: string;
  effectiveDate: string;
  formulaType: number;
  productType: number;
  customerEmail: string;
  annexeQuotationMotor: AnnexeQuotationMotor;
  selectedAsstandEq: SelectedAsstandEq;
  underwriterMotorObj: NewUnderwriterMotorObj;
  underwriterMotorUserSelectedObj: UnderwriterMotorObj;
  offer: Offer;
}

export interface SaveQuoteAutoBuilder {
  setPeriodicity(periodicity: string): this;
  setEffectiveDate(effectiveDate: string): this;
  setFormulaType(formulaType: number): this;
  setProductType(productType: number): this;
  setCustomerEmail(customerEmail: string): this;
  setAnnexeQuotationMotor(annexeQuotationMotor: AnnexeQuotationMotor): this;
  setSelectedAsstandEq(selectedAsstandEq: SelectedAsstandEq): this;
  setUnderwriterMotorObj(underwriterMotorObj: NewUnderwriterMotorObj): this;
  setUnderwriterMotorUserSelectedObj(
    underwriterMotorUserSelectedObj: UnderwriterMotorObj,
  ): this;

  setOffer(offer: Offer): this;
}

export interface BuilderData {
  effectiveDate: string;
  selectedAsstandEq: SelectedAsstandEq;
  underwriterMotorObj: UnderwriterMotorObj;
  offer: Offer;
  email: string;
  positionId: number;
  annexeQuotationMotor: NewAnnexeQuotationMotor;
  periodicity: string;
}

export enum MAX_AMOUNT {
  VENAL_VALUE = 75000000,
}

export enum MIN_AMOUNT {
  MARKET_VALUE = 1000000,
}
