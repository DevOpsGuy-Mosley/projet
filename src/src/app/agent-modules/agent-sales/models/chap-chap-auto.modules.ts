import {
  DirectQuestionFr,
  NewEnergy,
  PERIODICITY,
  Profession,
  Seniority,
  TypeClient,
  TypeSouscription,
} from "&app/agent-modules/models/commonDS";
import { FormControl, FormGroup } from "@angular/forms";

export interface AutoSubscriptionSteperForms {
  vehicleSpecificationsForm: FormGroup<AutoChapChapvehicleSpecificationsForm>;
  paymentForms: FormGroup<PaymentForm>;
  ownerInformationForm: FormGroup<OwnerInformationForm>;
}

export interface AutoChapChapvehicleSpecificationsForm {
  energy: FormControl<NewEnergy>;
  fiscalPower: FormControl<string>;
  numberSeats: FormControl<number>;
  dateFirstCirculation: FormControl<Date | null>;
  toitPanoramique: FormControl<boolean>;
  protectionGPS: FormControl<boolean>;
  formulas: FormControl<AutoChapChapFormulas>;
  contractDuration: FormControl<string>;
  autoChapChapType: FormControl<ChapChapAutoType>;
  newValue: FormControl<string>;
  marketValue: FormControl<string>;
  registrationNo: FormControl<string>;
  marke: FormControl<string>;
  model: FormControl<string>;
  chargeUtile: FormControl<string>;
  tracteurRoutier: FormControl<boolean>;
  remorqueAssocie: FormControl<boolean>;
}

export interface OwnerInformationForm {
  firstname: FormControl<string>;
  lastname: FormControl<string>;
  ownerContact: FormControl<string>;
  effectiveDate: FormControl<Date>;
  contractDuration: FormControl<PERIODICITY>;
  profession: FormControl<Profession>;
}

export enum AutoChapChapFormulas {
  MEDIUM = "MEDIUM",
  BASIC = "BASIC",
  BASICPLUS = "MEDIUM+",
  MINI = "MINI",
  DEFAULT = "",
}

export enum ChapChapAutoType {
  CAT401 = "401",
  CAT402 = "402",
  CAT403 = "403",
}
export interface PaymentForm {
  autoChapChapAssistance: FormControl<AutoChapChapAssistance>;
  paymentTelephoneNumber: FormControl<string>;
  paymentMethod: FormControl<string>;
  conditionsTermsAccepted: FormControl<boolean>;
  exactInformationAccepted: FormControl<boolean>;
<<<<<<< HEAD
}

export interface AutoChapChapCotation401 {
  profession: Profession;
  energie: NewEnergy;
  puissance: number;
  dmc: string;
  valeurNeuve: number;
  valeurVenale: number;
  nbrePlace: number;
  typeClient: TypeClient;
  seniority: Seniority;
  periodicity: PERIODICITY;
  effectiveDate: string;
  immatriculation: string;
  email: string;
  toitPanoramique: DirectQuestionFr;
  protectionGPS: DirectQuestionFr;
  typeSouscription: TypeSouscription;
  nomProprietaire: string;
  prenomsProprietaire: string;
  telephone: string;
  marque: string;
  modele: string;
}

export interface AutoChapChapCotation402And403 extends AutoChapChapCotation401 {
  categorie: string;
  chargeUtile: number;
  tracteurRoutier: DirectQuestionFr;
  remorqueAssocie: DirectQuestionFr;
}

export interface AutoChapChapAnnexeQuotationMotor {
  profession: string;
  motorPower: string;
  energy: string;
  dateMiseCirculation: string;
  valeurNeuve: string;
  valeurVenale: string;
  numberSeats: string;
  bonus: string;
  redComm: string;
  periodicity: PERIODICITY;
  periode: string;
  motorType: string;
  categorie: ChapChapAutoType;
  nbrFormule: number;
  cotationNumber: string;
  immatriculation: string;
  telephone: string;
  marque: string;
  modele: string;
  typeSouscription: string;
  ipt: string;
  protectionGPS: DirectQuestionFr;
  toitPanoramique: DirectQuestionFr;
  vtc: DirectQuestionFr;
  ageVehicule: string;
  lformule: string;
}

export interface AutoChapChapOfferMotor {
  formules: AutoChapChapFormulesMotor[];
}
export interface AutoChapChapGaranties {
  id: number;
  garantie: string;
  obligatoire: number;
}
export interface AutoChapChapAssistance {
  id: number;
  indexAA: boolean;
  assistance: string;
  montant: number;
  selectionnable: number;
  refs: string;
  mttc: number;
}
export interface AutoChapChapCommission {
  canal: string;
  numeroPayment: string;
  codeAgent: string;
  nomAgent: string;
  taux: string;
  isPayable: boolean;
  comPayer: number;
}

export interface AutoChapChapFormulesMotor {
  positionId: number;
  formula: string;
  premiumAnnualHT: number;
  feesAccessory: number;
  taxes: number;
  totalPremium: number;
  amountFGA: number;
  amountCEDEAO: number;
  premiumTotalPayer: number;
  garanties: AutoChapChapGaranties[];
  assistance: AutoChapChapAssistance[];
  soucrivableId: number;
  soucrivable: string;
  codeFormule: string;
  primeRC: number;
  commission: AutoChapChapCommission;
}

export interface AutoChapChapCotationResp {
  annexeQuotationMotor: AutoChapChapAnnexeQuotationMotor;
  offer: AutoChapChapOfferMotor;
}

export interface SaveBeforPaymentData {
  annexeQuotationMotor: AutoChapChapAnnexeQuotationMotor;
  formula: AutoChapChapFormulesMotor;
=======
>>>>>>> a69e9e93 (feat(auto-chap-chap): refront and api integration)
}

export interface AutoChapChapCotation401 {
  profession: Profession;
  energie: NewEnergy;
  puissance: number;
  dmc: string;
  valeurNeuve: number;
  valeurVenale: number;
  nbrePlace: number;
  typeClient: TypeClient;
  seniority: Seniority;
  periodicity: PERIODICITY;
  effectiveDate: string;
  immatriculation: string;
  email: string;
  toitPanoramique: DirectQuestionFr;
  protectionGPS: DirectQuestionFr;
  typeSouscription: TypeSouscription;
  nomProprietaire: string;
  prenomsProprietaire: string;
  telephone: string;
  marque: string;
  modele: string;
}

export interface AutoChapChapCotation402And403 extends AutoChapChapCotation401 {
  categorie: string;
  chargeUtile: number;
  tracteurRoutier: DirectQuestionFr;
  remorqueAssocie: DirectQuestionFr;
}

export interface AutoChapChapAnnexeQuotationMotor {
  profession: string;
  motorPower: string;
  energy: string;
  dateMiseCirculation: string;
  valeurNeuve: string;
  valeurVenale: string;
  numberSeats: string;
  bonus: string;
  redComm: string;
  periodicity: PERIODICITY;
  periode: string;
  motorType: string;
  categorie: ChapChapAutoType;
  nbrFormule: number;
  cotationNumber: string;
  immatriculation: string;
  telephone: string;
  marque: string;
  modele: string;
  typeSouscription: string;
  ipt: string;
  protectionGPS: DirectQuestionFr;
  toitPanoramique: DirectQuestionFr;
  vtc: DirectQuestionFr;
  ageVehicule: string;
  lformule: string;
}

export interface AutoChapChapOfferMotor {
  formules: AutoChapChapFormulesMotor[];
}
export interface AutoChapChapGaranties {
  id: number;
  garantie: string;
  obligatoire: number;
}
export interface AutoChapChapAssistance {
  id: number;
  indexAA: boolean;
  assistance: string;
  montant: number;
  selectionnable: number;
  refs: string;
  mttc: number;
}
export interface AutoChapChapCommission {
  canal: string;
  numeroPayment: string;
  codeAgent: string;
  nomAgent: string;
  taux: string;
  isPayable: boolean;
  comPayer: number;
}

export interface AutoChapChapFormulesMotor {
  positionId: number;
  formula: string;
  premiumAnnualHT: number;
  feesAccessory: number;
  taxes: number;
  totalPremium: number;
  amountFGA: number;
  amountCEDEAO: number;
  premiumTotalPayer: number;
  garanties: AutoChapChapGaranties[];
  assistance: AutoChapChapAssistance[];
  soucrivableId: number;
  soucrivable: string;
  codeFormule: string;
  primeRC: number;
  commission: AutoChapChapCommission;
}

export interface AutoChapChapCotationResp {
  annexeQuotationMotor: AutoChapChapAnnexeQuotationMotor;
  offer: AutoChapChapOfferMotor;
}
