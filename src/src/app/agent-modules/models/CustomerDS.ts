import { Errors } from "./commonDS";

export interface CustomerDS extends Partial<CustomerDTO> {
  customerID: number;
  title: string;
  firstName: string;
  lastName: string;
  emailId: string;
  phoneNumber: string;
  pushMessageIdentifier: string;
  adminComment: string;
  applanguage: string;
  dob: string;
  diapazonID: string;
  oSvrson: string;
  structure?: string;
}

export interface CustomerReq {
  customerId: number;
}

export interface CustomerResp {
  customerdetails: CustomerDS;
  apistatus: boolean;
  apiErrorDtls: Errors;
}

export interface CustomerDTO {
  idDiapazon: string;
  idCardType: string;
  idNumber: string;
  firstname: string;
  gender: "M" | "F";
  lastname: string;
  birthdate: string;
  birthplace: string;
  phone: string;
  email: string;
  accountNumber: number;
  agentCode: string;
  address: string;
  profession: string;
  employer: string;
  matrimonialstatus: "Single" | "Married" | "Divorced";
  postalAddress: string;
  rib: string;
}

export interface CustomerUpdateDTO {
  idDiapazon: number;
  customerDetails: CustomerDetail;
}

export interface CustomerDetail {
  idDiapazon: string;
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
  profession: string;
  employer: string;
  matrimonialstatus: Matrimonialstatus;
  postalAddress: string;
  rib: string;
}

export enum Matrimonialstatus {
  single = "Single",
  married = "Married",
  divorced = "Divorced",
}

export interface CustomerDetailsByIdDiapazonResp {
  status: boolean;
  message: string;
  error: Errors;
  data: CustomerDetailsByIdDiapazonData;
}

export interface CustomerDetailsByIdDiapazonData
  extends Omit<CustomerDTO, "agentCode"> {
  user: CustomerDetailsUser;
}

export interface CustomerDetailsUser {
  active: true;
  creation: string;
  id: number;
  lastUpdate: string;
  password: string;
  roles: string;
  username: string;
}
