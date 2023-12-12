import { Errors } from "./commonDS";
import { LifePolicy, NonLifeMotorPolicy } from "./diapazonmwPoliciesDS";

export interface GetagentPolicyReq {
  agentEmail: string;
  agentID: number;
}

export interface GetCustomerPolicyReq {
  agentEmail: string;
  customerEmail: string;
  agentID: number;
}

export interface GetCustomersReq {
  agentEmail: string;
  customerDiapazonId: string;
}

export interface PolicyDetails {
  accessoryFees: number;
  annualPremium: number;
  contractNumber: string;
  contributorFees: number;
  customer: CustomerDetails;
  dateEndEffect: Date;
  dateOfEffect: Date;
  expiration: Date;
  formula: string;
  id: number;
  email: string;
  nonLifeProduct: boolean;
  periodicity: string;
  policyStatus: Policystatus;
  prime: number;
  tax: number;
  typeProduct: string;
  productModel: ProductModel;
}

export interface CustomerDetails {
  birthdate: Date;
  email: string;
  firstname: string;
  gender: string;
  idDiapazon: string;
  lastname: string;
  phone: string;
  creation: string;
}

export interface Customer {
  accountNumber: number;
  address: string;
  birthdate: string;
  birthplace: string;
  creation: string;
  email: string;
  employer: string;
  firstname: string;
  gender: string;
  idCardType: string;
  idDiapazon: string;
  idNumber: string;
  lastUpdate: string;
  lastname: string;
  matrimonialstatus: string;
  oldCustomer: boolean;
  phone: string;
  postalAddress: string;
  profession: string;
  profileType: string;
  rib: string;
  user: { id: number; username: string; active: true; roles: string };
  active: true;
  id: number;
  roles: string;
  username: string;
  webDiapazonCustomer: boolean;
}

export interface TransfertCustomerDTO {
  diapazonId: string;
  idCardType: string;
  idNumber: string;
  firstname: string;
  gender: string;
  lastname: string;
  birthdate: string;
  birthplace: string;
  phone: string;
  email: string;
  accountNumber: number;
  agentCode: string;
  address: string;
  employer: string;
  matrimonialstatus: string;
  postalAddress: string;
  rib: string;
}

export interface Policystatus {
  active: boolean;
  code: number;
  codeAalis: string;
  codeArchipel: string;
  creation: string;
  id: number;
  label: string;
}

export interface ProfilePolicyReq {
  agentemail: string;
  customerEmail: string;
  contractNumber: string;
}

export interface ProfilePolicyResp {
  lifePolicies: LifePolicy;
  nonLifeMotorPolicies: NonLifeMotorPolicy;
  policyType: LifeNonlife;
  apiStatus: boolean;
  apiErrorDtls: Errors;
}

export enum LifeNonlife {
  life,
  nonlife,
}

export interface AgentDashBoardReq {
  year: string;
  month: string;
}

// export interface AgentDashBoardResp {
//     totalOverallQuotations: string;
//     totalQuotesEtudes: string;
//     totalQuotesProtecta: string;
//     totalQuotesSolidas: string;
//     totalQuotesRetire: string;
//     totalQuotesAPA: string;
//     totalQuotesMotorOnly: string;
//     totalQuotesAutoOnly: string;
//     totalQuotesMotorAuto: string;
//     totalQuotesLife: string;
//     totalQuotesNonLife: string;
//     totalSubmitaQuery: string;
//     totalFetchedTemporayContract: string;
//     totalPaidinAgency: string;
//     agentTotalOverallQuotations: string;
//     agentTotalQuotesEtudes: string;
//     agentTotalQuotesProtecta: string;
//     agentTotalQuotesSolidas: string;
//     agentTotalQuotesRetire: string;
//     agentTotalQuotesAPA: string;
//     agentTotalQuotesMotorOnly: string;
//     agentTotalQuotesAutoOnly: string;
//     agentTotalQuotesMotorAuto: string;
//     agentTotalQuotesLife: string;
//     agentTotalQuotesNonLife: string;
//     agentTotalSubmitaQuery: string;
//     agentTotalFetchedTemporayContract: string;
//     agentTotalPaidinAgency: string;
//     agentPeriodOverallQuotations: string;
//     agentPeriodQuotesEtudes: string;
//     agentPeriodQuotesProtecta: string;
//     agentPeriodQuotesSolidas: string;
//     agentPeriodQuotesRetire: string;
//     agentPeriodQuotesAPA: string;
//     agentPeriodQuotesMotorOnly: string;
//     agentPeriodQuotesAutoOnly: string;
//     agentPeriodQuotesMotorAuto: string;
//     agentPeriodQuotesLife: string;
//     agentPeriodQuotesNonLife: string;
//     agentPeriodSubmitaQuery: string;
//     agentPeriodFetchedTemporayContract: string;
//     agentPeriodPaidinAgency: string;
//     apiStatus: boolean;
//     apiErrorDtls: Errors;
// }

export interface AgentDashBoardResp {
  totalOverallQuotations: string;
  totalQuotesEtudes: string;
  totalQuotesProtecta: string;
  totalQuotesSolidas: string;
  totalQuotesRetire: string;
  totalQuotesAPA: string;
  totalQuotesMotorOnly: string;
  totalQuotesAutoOnly: string;
  totalQuotesMotorAuto: string;
  totalQuotesLife: string;
  totalQuotesNonLife: string;
  totalSubmitaQuery: string;
  totalFetchedTemporayContract: string;
  totalPaidinAgency: string;
  totalSavedPayInAgency: string;
  agentTotalOverallQuotations: string;
  agentTotalQuotesEtudes: string;
  agentTotalQuotesProtecta: string;
  agentTotalQuotesSolidas: string;
  agentTotalQuotesRetire: string;
  agentTotalQuotesAPA: string;
  agentTotalQuotesMotorOnly: string;
  agentTotalQuotesAutoOnly: string;
  agentTotalQuotesMotorAuto: string;
  agentTotalQuotesLife: string;
  agentTotalQuotesNonLife: string;
  agentTotalSubmitaQuery: string;
  agentTotalFetchedTemporayContract: string;
  agentTotalPaidinAgency: string;
  agentPeriodOverallQuotations: string;
  agentPeriodQuotesEtudes: string;
  agentPeriodQuotesProtecta: string;
  agentPeriodQuotesSolidas: string;
  agentPeriodQuotesRetire: string;
  agentPeriodQuotesAPA: string;
  agentPeriodQuotesMotorOnly: string;
  agentPeriodQuotesAutoOnly: string;
  agentPeriodQuotesMotorAuto: string;
  agentPeriodQuotesLife: string;
  agentPeriodQuotesNonLife: string;
  agentPeriodSubmitaQuery: string;
  agentPeriodFetchedTemporayContract: string;
  agentPeriodPaidinAgency: string;
  agentPeriodSavedPayInAgency: string;
  agentTotalPaidinAgencyJan: string;
  agentTotalPaidinAgencyFeb: string;
  agentTotalPaidinAgencyMar: string;
  agentTotalPaidinAgencyApr: string;
  agentTotalPaidinAgencyMay: string;
  agentTotalPaidinAgencyJun: string;
  agentTotalPaidinAgencyJul: string;
  agentTotalPaidinAgencyAug: string;
  agentTotalPaidinAgencySep: string;
  agentTotalPaidinAgencyOct: string;
  agentTotalPaidinAgencyNov: string;
  agentTotalPaidinAgencyDec: string;
  agentTotalSubmitaQueryJan: string;
  agentTotalSubmitaQueryFeb: string;
  agentTotalSubmitaQueryMar: string;
  agentTotalSubmitaQueryApr: string;
  agentTotalSubmitaQueryMay: string;
  agentTotalSubmitaQueryJun: string;
  agentTotalSubmitaQueryJul: string;
  agentTotalSubmitaQueryAug: string;
  agentTotalSubmitaQuerySep: string;
  agentTotalSubmitaQueryOct: string;
  agentTotalSubmitaQueryNov: string;
  agentTotalSubmitaQueryDec: string;
  agentTotalPaidinAgencyEtudes: string;
  agentTotalPaidinAgencySolidas: string;
  agentTotalPaidinAgencyRetire: string;
  agentTotalPaidinAgencyProtecta: string;
  agentTotalPaidinAgencyMotorAuto: string;
  agentTotalPaidinAgencyAPA: string;
  agentTotalSavedPayInAgency: string;
  totalSaveInAgency: string;
  totalAmtSaveInAgency: string;
  totalSaveLater: string;
  totalAmtSaveLater: string;
  totalNumberPaidInAgency: string;
  totalAmtPaidInAgency: string;
  totalNumberSavePaid: string;
  totalAmtSaveLaterPaid: string;
  apiStatus: boolean;
  apiErrorDtls: Errors;

  totalOverallSubscription: string;
  totalSubscriptionEtudes: string;
  totalSubscriptionProtecta: string;
  totalSubscriptionSolidas: string;
  totalSubscriptionRetire: string;
  totalSubscriptionAPA: string;
  totalSubscriptionMotorOnly: string;
  totalSubscriptionAutoOnly: string;
  totalSubscriptionMotorAuto: string;
  totalSubscriptionLife: string;
  totalSubscriptionNonLife: string;
  agentTotalOverallSubscription: string;
  agentTotalSubscriptionEtudes: string;
  agentTotalSubscriptionProtecta: string;
  agentTotalSubscriptionSolidas: string;
  agentTotalSubscriptionRetire: string;
  agentTotalSubscriptionAPA: string;
  agentTotalSubscriptionMotorOnly: string;
  agentTotalSubscriptionAutoOnly: string;
  agentTotalSubscriptionMotorAuto: string;
  agentTotalSubscriptionLife: string;
  agentTotalSubscriptionNonLife: string;
  agentPeriodOverallSubscription: string;
  agentPeriodSubscriptionEtudes: string;
  agentPeriodSubscriptionProtecta: string;
  agentPeriodSubscriptionSolidas: string;
  agentPeriodSubscriptionRetire: string;
  agentPeriodSubscriptionAPA: string;
  agentPeriodSubscriptionMotorOnly: string;
  agentPeriodSubscriptionAutoOnly: string;
  agentPeriodSubscriptionMotorAuto: string;
  agentPeriodSubscriptionLife: string;
  agentPeriodSubscriptionNonLife: string;

  totalClaimsSubmitted: string;
  agentTotalClaimsSubmitted: string;
  agentPeriodClaimsSubmitted: string;
}

export interface csvstringDashboardReq {
  agentCode: string;
  agencyCode: string;
  methodName: string;
  year: string;
  month: string;
}

export interface csvstringDashboardResp {
  csvstring: string;
  apiStatus: boolean;
  apiErrorDtls: Errors;
}
export interface ProductModel {
  id: number;
  label: string;
  active: boolean;
  productType?: ProductType;
  operationEntity?: OperationEntity;
  adhesionFees: number;
  acquisitionFees: number;
  code: number;
}

export interface ProductType {
  id: number;
  code: string;
  label: string;
  active: boolean;
  creation: string;
  lastUpdate: string;
}

export interface OperationEntity {
  id: number;
  code: number;
  label: string;
  active: boolean;
  creation: string;
}

export interface SharebrochureParam {
  productcode: string;
  emails: string;
  emailSubject: string;
  emailMessage: string;
}

export interface SharebrochureResp {
  apistatus: boolean;
  apiErrorDtls: Errors;
}

export interface PolicyotpvalidateReq {
  agentcode: string;
  policyno: string;
  customerphone: string;
  customerEmail: string;
  otp: string;
}

export interface PolicyotpGenerateReq {
  agentcode: string;
  policyno: string;
  customerphone: string;
  customerEmail: string;
}

export interface PolicyStatus {
  active: boolean;
  code: number;
  codeAalis: string;
  codeArchipel: string;
  creation: string;
  id: number;
  label: string;
}

export interface Customer {
  birthdate: string;
  email: string;
  firstname: string;
  gender: string;
  idDiapazon: string;
  lastname: string;
  phone: string;
}

export interface AgentPolicy {
  accessoryFees: number;
  annualPremium: number;
  contractNumber: string;
  contributorFees: number;
  customer: Customer;
  dateEndEffect: string;
  dateOfEffect: string;
  expiration: string;
  formula: string;
  id: number;
  nonLifeProduct: boolean;
  periodicity: string;
  policyStatus: PolicyStatus;
  prime: number;
  tax: number;
  typeProduct: string;
}
