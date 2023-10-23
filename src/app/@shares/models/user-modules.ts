export interface UserModels {
  active: string;
  codeAgency: string;
  codedp: string;
  exp: number;
  iat: number;
  nameagent: string;
  nameid: string;
  nbf: number;
  nomPS: string;
  phone: string;
  typeAgent: string;
}

export interface customer {
  birthdate: Date;
  firstname: string;
  gender: string;
  email: string;
  idDiapazon: string;
  lastname: string;
  phone: string;
  creation: Date;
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
}

export enum Status {
  INTERESTED = 'Interested',
  WAINTING = 'Waiting',
  REFLECTING = 'Reflecting',
  ABANDONED = 'Abandoned',
  NO_INTERESTED = 'Not Interested',
}
