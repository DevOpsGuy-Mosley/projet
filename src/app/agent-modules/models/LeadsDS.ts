import { Errors } from "./commonDS";

export interface AddleadInfo {
  leadID: string;
  lastName: string;
  firstName: string;
  phoneNumber: string;
  emailID: string;
  title: string;
  dOB: string;
  sex: string;
  languagePreference: string;
  dateforContact: string;
  timeforContact: string;
  status: string;
  productInterested: string;
  comments: string;
  profession: string;
  companyName: string;
  maritalStatus: string;
  numberChildrenCharge: string;
  estimatedMonthlyBudget: string;
  property: string;
  otherInsurer: string;
  nameOtherInsurer: string;
  productOtherInsurer: string;
  nextRenewal: string;
  productInterested1: string;
  productInterested2: string;
  productInterested3: string;
  firstContactDate: string;
  lastRecallDate: string;
}

export interface LeadsModels {
  comments: string;
  companyName: string;
  dateforContact: string;
  dob: string;
  emailID: string;
  estimatedMonthlyBudget: string;
  firstContactDate: string;
  firstName: string;
  languagePreference: string;
  lastName: string;
  lastRecallDate: string;
  leadID: string;
  maritalStatus: string;
  nameOtherInsurer: string;
  nextRenewal: string;
  numberChildrenCharge: string;
  otherInsurer: "";
  phoneNumber: string;
  productInterested: string;
  productInterested1: string;
  productInterested2: string;
  productInterested3: string;
  productOtherInsurer: string;
  profession: string;
  property: string;
  sex: string;
  status: string;
  timeforContact: string;
  title: string;
}
export interface AddleadResp {
  apistatus: boolean;
  apiErrorDtls: Errors;
}

export type LeadsSatus =
  | "Intéressé"
  | "En attente"
  | "Réflexion"
  | "Abandonné"
  | "Pas intéressé";

export interface GetAllleadReq {
  agentCode: string;
  agentEmailID: string;
}

export interface GetAllleadResp {
  leadDetailslist: LeadsModels[];
  apistatus: boolean;
  apiErrorDtls: Errors;
}
export interface AddleadUploadcsvInfo {
  agentCode: string;
  base64CsvString: string;
}

export interface AddleadUploadcsvResp {
  apistatus: boolean;
  totalProcesd: string;
  apiErrorDtls: Errors;
}

export interface leadConvertInfo {
  leadID: string;
  phoneNumber: string;
}

export interface leadConvertInforesp {
  customerID: string;
  apistatus: boolean;
  email: string;
  dob: string;
  apiErrorDtls: Errors;
}

export interface leadValidateOtpInfo {
  leadID: string;
  phoneNumber: string;
  oTP: string;
}

export interface leadValidateOtpresp {
  apistatus: boolean;
  apiErrorDtls: Errors;
}

export interface leadSendOtpInfo {
  leadID: string;
  phoneNumber: string;
}

export interface leadSendOtpresp {
  apistatus: boolean;
  apiErrorDtls: Errors;
}
