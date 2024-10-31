import { Errors } from "./commonDS";

export interface CustomerDS {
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
  matrimonialstatus: "Single" | "Married" | "Divorced";
  postalAddress: string;
  rib: string;
}

export interface CustomerUpdateDTO {
  idDiapazon: number;
  customerDetails: {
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
    matrimonialstatus: "Single" | "Married" | "Divorced";
    postalAddress: string;
    rib: string;
  };
}

export interface CustomerDetailsByIdDiapazonResp {
  status: boolean;
  message: string;
  error: Errors;
  data: CustomerDetailsByIdDiapazonData;
}

export interface CustomerDetailsByIdDiapazonData {
  birthdate: string;
  email: string;
  accountNumber: string;
  firstname: string;
  gender: string;
  idDiapazon: string;
  lastname: string;
  phone: string;
  birthplace: string;
  matrimonialstatus: string;
  idCardType: string;
  idNumber: string;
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
