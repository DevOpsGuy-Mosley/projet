import { Errors, Gender } from "./commonDS";
import { Files } from "./InfoServiceDS";
import { SLAMasterCategoryType } from "./QueryDS";

export interface EditContractResponseInfo {
  apistatus: boolean;
  apiErrorDtls: Errors;
}

export interface EditContractCustDtls {
  eMail: string;
  name: string;
  phoneNumber: string;
}

export interface EditContractRequestInfo {
  custemerMail: string;
  customerDtls: EditContractCustDtls;
  policyNo: string;
  productType: string;
  sLACategory: SLAMasterCategoryType;
  beneficaryInfo: BeneficaryChangeInfo;
  files: Files[];
  subscriberChangeInfoList: EditContactChangeInfo[];
  insuredChangeInfoList: EditContactChangeInfo[];
  statusChangeInfoList: EditContactChangeInfo[];
  contribuitionChangeInfo: EditContactChangeInfo[];
}

export interface EditAutoContractRequestInfo {
  custemerMail: string;
  customerDtls: EditContractCustDtls;
  policyNo: string;
  productType: string;
  sLACategory: SLAMasterCategoryType;
  files: Files[];
  subscriberChangeInfoList: EditContactChangeInfo[];
  vehicleChangeInfoList: EditContactChangeInfo[];
  contratDurationChangeInfo: EditContactChangeInfo[];
}

export interface EditAPAContractRequestInfo {
  custemerMail: string;
  customerDtls: EditContractCustDtls;
  policyNo: string;
  productType: string;
  sLACategory: SLAMasterCategoryType;
  files: Files[];
  beneficaryInfo: BeneficaryChangeInfo;
  insuredChangeInfoList: EditContactChangeInfo[];
  contractChangeInfoList: EditContactChangeInfo[];
}
export interface EditContactChangeInfo {
  changeHead: string;
  oldValue: string;
  newValue: string;
}

export interface BeneficaryChangeInfo {
  beneficaryChanged: boolean;
  leagalBeneficary: boolean;
  beneficaryInfoChangeList: BeneficaryDetailsInfo[];
}

export interface BeneficaryDetailsInfo {
  currntTickcout: string;
  firstName: string;
  lastName: string;
  gender: Gender;
  percentage: string;
  dob: string;
  relationship: string;
  relationShipIndex: number;
  beneficiaryType: string;
  email: string;
  phone: string;
}
