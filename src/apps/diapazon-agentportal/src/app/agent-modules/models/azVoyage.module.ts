import { FormControl, FormGroup } from "@angular/forms";
import { Payment } from "../agent-sales/models/chap-chap.model";
import { Files, SubscriptionProductType } from "./subscriptionDS";

export enum AZ_VOYAGE_TYPE_QUOTE {
  FOR_YOURSELF = "FOR_YOURSELF",
  FOR_A_THIRD_PARTY = "FOR_A_THIRD_PARTY",
}

export type AzVoyageTypeQuote = AZ_VOYAGE_TYPE_QUOTE;

export interface QuotesAzVoyageCalcQuoteDTO {
  email: string;
  typeQuote: AzVoyageTypeQuote;
  dateDepart: string;
  dateRetour: string;
  dateNaissance: string;
  paysDestination: string;
}

export interface QuotesAzVoyageCalcQuoteResp {
  numDevis: string;
  destination: string;
  typeDestination: string;
  pays: string;
  dateDepart: string;
  dateArrive: string;
  dateExpiration: string;
  periodeValidite: string;
  dateNaissance: string;
  dureVoayage: number;
  ageAssure: number;
  plafondGarantiesEuro: string;
  plafondGarantiesCfa: string;
  dureeCommerciale: string;
  dureeExpirationCommerciale: string;
  primeTTC: number;
  dateSuppression: string;
  garantiesIncluses: { garantie: string }[];
}

export interface VoyageSaveQuoteDTO {
  productCode: number;
  email: string;
  productName: string;
  planName: string;
  planCode: number;
  quoteData: QuotesAzVoyageCalcQuoteResp;
}

export interface ViewVoyageQuoteResp {
  saveQuoteReqObj: QuotesAzVoyageCalcQuoteResp;
  apistatus: true;
}

export interface VoyageSubscriptionSteperForms {
  agentInfoForms: FormGroup<VoyageAgentInfoForms>;
  travelerInformationForms: FormGroup<VoyageTravelerInformationForms>;
  contractInfoForms: FormGroup<VoyageContractInfoForms>;
  formsSummary: FormGroup<VoyageFormsSummary>;
  paySummaryForms: FormGroup<VoyagePaySummaryForms>;
}

export interface VoyageAgentInfoForms {
  agentcode: FormControl<string>;
}

export interface VoyageTravelerInformationForms {
  passportNumber: FormControl<string>;
  contact: FormControl<string>;
  postalAddress: FormControl<string>;
  iddocumentNameRecto: FormControl<Files>;
  dob: FormControl<string>;
  lastname: FormControl<string>;
  firstname: FormControl<string>;
  email: FormControl<string>;
  profession: FormControl<string>;
  nationalite: FormControl<string>;
  gender: FormControl<string>;
  birthplace: FormControl<string>;
}

export interface VoyageContractInfoForms {
  departureDate: FormControl<string>;
  arrivalDate: FormControl<string>;
  expirationDate: FormControl<string>;
  primeTTC: FormControl<number>;
  typeDestination: FormControl<string>;

  destination: FormControl<string>;
  periodValidity: FormControl<string>;
  commercialDuration: FormControl<string>;
  ceilingGuaranteesCfa: FormControl<string>;
  ceilingGarantiesEuro: FormControl<string>;
}

export interface VoyageContractInfos {
  departureDate: string;
  arrivalDate: string;
  expirationDate: string;
  primeTTC: number;
  typeDestination: string;
  destination: string;
  periodValidity: string;
  commercialDuration: string;
  ceilingGuaranteesCfa: string;
  ceilingGarantiesEuro: string;
}

export interface VoyageFormsSummary {
  effectiveDate: FormControl<Date | null>;
  agentcode: FormControl<string>;
  passportNumber: FormControl<string>;
  contact: FormControl<string>;
  postalAddress: FormControl<string>;
  iddocumentNameRecto: FormControl<string>;
  departureDate: FormControl<string>;
  arrivalDate: FormControl<string>;
  expirationDate: FormControl<string>;
  primeTTC: FormControl<number>;
  typeDestination: FormControl<string>;
  dob: FormControl<string>;
  destination: FormControl<string>;
  periodValidity: FormControl<string>;
  lastname: FormControl<string>;
  firstname: FormControl<string>;
  email: FormControl<string>;
  nationalite: FormControl<string>;
  profession: FormControl<string>;
  commercialDuration: FormControl<string>;
  ceilingGuaranteesCfa: FormControl<string>;
  ceilingGarantiesEuro: FormControl<string>;
  beneficiaries: FormControl<string>;
  gender: FormControl<string>;
  birthplace: FormControl<string>;
  accptFormControl: FormControl<string>;
  chkAcceptCorrectInfo: FormControl<string>;
  sign: FormControl<string>;
}

export interface VoyagePaySummaryForms {
  productName: FormControl<string>;
  amount: FormControl<number>;
  operatorFee: FormControl<number>;
  totalAmount: FormControl<number>;
  agencyCode: FormControl<string>;
  reciptId: FormControl<string>;
  datePaymnt: FormControl<Date>;
  paymentMethod: FormControl<string>;
  phnPhoneNo: FormControl<string>;
}

export interface VoyagePaySummary {
  productName: string;
  amount: number;
  operatorFee: number;
  totalAmount: number;
  agencyCode: string;
  reciptId: string;
  datePaymnt: Date;
  paymentMethod: string;
  phnPhoneNo: string;
}

export interface VoyageSaveBeforePaymentDto {
  ProductCode: number;
  quoteID: string;
  buypolicyDocuments: BuypolicyDocuments;
  saveQuoteReqObj: QuotesAzVoyageCalcQuoteResp;
  inputVoyageSubscription: InputVoyageSubscription;
}

export interface BuypolicyDocuments {
  files: Files[];
  sign: string;
}

export interface InputVoyageSubscription {
  email: string;
  numDevis: string;
  codeAgent: string;
  payment: Payment;
  assure: VoyageAssure;
  effectiveDate: string;
  sign: string;
  subscriptionProductType: SubscriptionProductType;
}

export interface VoyageAssure {
  address: string;
  birthdate: string;
  birthplace: string;
  email: string;
  firstname: string;
  gender: string;
  lastname: string;
  nationalite: string;
  numPassport: string;
  phone: string;
  profession: string;
}

export interface TravelerInformation {
  passportNumber: string;
  contact: string;
  postalAddress: string;
  iddocumentNameRecto: Files;
  dob: string;
  lastname: string;
  firstname: string;
  email: string;
  profession: string;
  nationalite: string;
  gender: string;
  birthplace: string;
}
