import { Errors } from './commonDS';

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
export interface AddleadResp {
  apistatus: boolean;
  apiErrorDtls: Errors;
}

export type LeadsSatus =
  | 'Intéressé'
  | 'En attente'
  | 'Réflexion'
  | 'Abandonné'
  | 'Pas intéressé';

export interface GetAllleadReq {
  agentCode: string;
  agentEmailID: string;
}

export interface GetAllleadResp {
  leadDetailslist: AddleadInfo[];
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
