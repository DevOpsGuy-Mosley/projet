import { PolicyPeriodicity } from "./commonDS";

export interface PonctualContractCheckingReq {
  agentID: string;
  ponctualContractCheckingDtls: PonctualContractCheckingDtls;
}

export interface PonctualContractCheckingDtls {
  bankCode: string;
  contractNumber: string;
  isBankSouscriptionContract: boolean;
  productCode: number;
  productType: string;
}
export interface PunctualSrchDtlsResp {
  status: boolean;
  message: string;
  error: unknown;
  data: PonctualLifePolicyDtls;
}

export interface PonctualLifePolicyDtls {
  bankName: string;
  cir: string;
  contractNumber: string;
  countOfContribution: number;
  firstname: string;
  funeralPremium: number;
  guaranteedCapital: number;
  isBankSouscriptionContract: boolean;
  isMissingContribution: boolean | null;
  lastDateUpdatedCir: string;
  lastname: string;
  missingContributionNumber: number;
  monthlyContribution: number;
  periodicity: PolicyPeriodicity;
  productName: string;
  productType: PolicyProductType;
  subscriberNumber: number;
  subscriptionDate: string;
}

export enum PolicyProductType {
  SAVING,
  FUNERAL,
}
