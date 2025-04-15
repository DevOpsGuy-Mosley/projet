import { FormControl, FormGroup } from "@angular/forms";
import { PartnerClient } from "./partner-client.module";

export interface SGCIAutoCalculateQuote {
  partnerClient: PartnerClient;
  inputsMotor: SGCIinputsMotor;
}

export interface SGCIinputsMotor {
  profession: string;
  energie: string;
  puissance: number;
  legalQuality: string;
  dmc: string;
  valeurNeuve: number;
  valeurVenale: number;
  nbrePlace: number;
  typeClient: string;
  seniority: string;
  periodicity: string;
  effectiveDate: string;
  authorClaim: string;
  email: string;
  protectionGPS: string;
  toitPanoramique: string;
  ipt: string;
  vtc: string;
}

export interface AutoSubscriptionFormsSteperForms {
  partnerInfoForms: FormGroup<PartnerInfoForms>;
  vehicleInfoForms: FormGroup<VehicleInfoForms>;
  driverInfoForms: FormGroup<DriverInfoForms>;
  formsSummary: FormGroup<SGCISubscriptionFormsSummary>;
  makePaymentForms: FormGroup<MakePaymentForms>;
  paymentForms: FormGroup<PaymentForms>;
  paymentBySycapayForms: FormGroup<PaymentBySycapayForms>;
}

export interface PartnerInfoForms {
  codePartner: FormControl<string>;
  namePartner: FormControl<string>;
}

export interface VehicleInfoForms {
  make: FormControl<string>;
  model: FormControl<string>;
  registrationNo: FormControl<string>;
  chassisNo: FormControl<string>;
}

export interface DriverInfoForms {
  uploadDrivingLicence: FormControl<string>;
  drivingLicenceNo: FormControl<string>;
  drivingLicenceCategory: FormControl<string>;
  isUsualdriver: FormControl<boolean>;
  address: FormControl<string>;
  dateObtained: FormControl<string>;
  obtainedPlace: FormControl<string>;
  uploadIdentityCard: FormControl<string>;
  drivingTitle: FormControl<string>;
  firstname: FormControl<string>;
  lastname: FormControl<string>;
  contact: FormControl<string>;
  city: FormControl<string>;
}

export interface SGCISubscriptionFormsSummary {
  codePartner: FormControl<string>;
  namePartner: FormControl<string>;
  make: FormControl<string>;
  model: FormControl<string>;
  registrationNo: FormControl<string>;
  chassisNo: FormControl<string>;
  uploadDrivingLicence: FormControl<string>;
  drivingLicenceNo: FormControl<string>;
  drivingLicenceCategory: FormControl<string>;
  isUsualdriver: FormControl<boolean>;
  address: FormControl<string>;
  dateObtained: FormControl<string>;
  obtainedPlace: FormControl<string>;
  uploadIdentityCard: FormControl<string>;
  drivingTitle: FormControl<string>;
  firstname: FormControl<string>;
  lastname: FormControl<string>;
  contact: FormControl<string>;
  sign: FormControl<string>;
  acceptExactInfos: FormControl<boolean>;
  acceptGeneralInfo: FormControl<boolean>;
  effectiveDate: FormControl<Date>;
}

export interface MakePaymentForms {
  productName: FormControl<string>;
  amountPayable: FormControl<string>;
  paymentMethod: FormControl<string>;
}

export interface PaymentForms {
  holdersName: FormControl<string>;
  cardNumber: FormControl<string>;
  expirationMonth: FormControl<string>;
  expirationYear: FormControl<string>;
  securityCode: FormControl<string>;
}

export interface PaymentBySycapayForms {
  offername: FormControl<string>;
  amt: FormControl<string>;
  memfee: FormControl<string>;
  totamt: FormControl<string>;
  agencycode: FormControl<string>;
  reeciptid: FormControl<string>;
  paymentDate: FormControl<string>;
  paymentmethod: FormControl<string>;
  phoneNo: FormControl<string>;
}
export interface SaveQuoteDTO {
  periodicity: string;
  effectiveDate: string;
  annexeQuotationMotor: SGCIAutoAnnexeQuotationMotor;
  underwriterMotorObj: UnderwriterMotorObj;
  partnerClient: PartnerClient;
}

export interface UnderwriterMotorObj {
  offer: SGCIQuoteOffer;
}

export interface SGCIQuoteOffer {
  newFormules: SGCIQuoteFormules[];
}

export interface SGCIQuoteFormules {
  positionId: number;
  formula: string;
  premiumAnnualHT: number;
  feesAccessory: number;
  taxes: number;
  totalPremium: number;
  amountFGA: number;
  amountCEDEAO: number;
  premiumTotalPayer: number;

  garanties: SGCIAutoGaranty[];

  assistance: SGCIAutoAssistance[];
  soucrivableId: number;
  soucrivable: string;
  primeRC: number;
  contributingAccessory: number;
  codeFormule: string;
}

export interface SGCIAutoGaranty {
  id: number;
  garantie: string;
  montant: number;
  obligatoire: boolean;
}

export interface SGCIAutoAssistance {
  id: number;
  indexAA: boolean;
  assistance: string;
  montant: number;
  selectionnable: number;
  refs: string;
  mttc: number;
}

export interface SGCIAutoAnnexeQuotationMotor {
  profession: string;
  motorPower: string;
  energy: string;
  dmc: string;
  valeurNeuve: string;
  valeurVenale: string;
  numberSeats: string;
  bonusCible?: string;
  bonus: string;
  redComm: string;
  motorType: string;
  categorie: string;
  nbrFormule: string;
  cotationNumber: string;
}
