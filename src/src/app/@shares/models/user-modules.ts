export interface UserModule {
  active?: string;
  nameagent: string;
  nameid: string;
  typeAgent: string;
  codedp: string;
  reseauPaiement: string | null;
  numeroPaiement: string | null;
}

export interface customer {
  birthdate: Date;
  firstname: string;
  gender: string;
  email: string;
  idDiapazon: string;
  lastname: string;
  phone: string;
  creation: string;
}

export interface QuotecustomerquryData {
  firstname: string;
  lastname: string;
  phone: string;
  email: string;
  idDiapazon: string;
}

export interface CustomerInfos {
  emailID: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  dateofBirth: string;
  gender?: string;
}

export enum Status {
  INTERESTED = "Interested",
  WAINTING = "Waiting",
  REFLECTING = "Reflecting",
  ABANDONED = "Abandoned",
  NO_INTERESTED = "Not Interested",
}

export interface CustomerById {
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
