export interface Errors {
  errorrCode: string;
  actualError: string;
  errorrTitle: string;
  errorrMessage: string;
}

export enum Gender {
  Male,
  Female,
}

export enum ProfileType {
  CUSTOMER,
  AGENT,
}

export enum Periodicity {
  MONTHLY,
  QUARTERLY,
  SEMESTERLY,
  YEARLY,
}

export enum IDCardType {
  CNI,
  PASSPORT,
  PERMIS,
  ATTESTATION,
  NON_DEFINI,
}

export interface Beneficiary {
  id?: number;
  gender: string;
  firstname: string;
  lastname: string;
  phone: string;
  email: string;
  birthdate: string;
  percentageOfDistribution: number;
  relationshipCode: string;
}

export enum PolicyPeriodicity {
  MONTHLY,
  QUARTERLY,
  BIANNUAL,
  YEARLY,
}

export interface ProductShare {
  productName: string;
  ProductCode: string;
}

export enum NewEnergy {
  DIESEL = "GASOLINE",
  FUEL = "FUEL",
  DEFAULT = "",
}

export enum DirectQuestionFr {
  NON = "NON",
  OUI = "OUI",
  DEFAULT = "",
}

export enum Energy {
  DIESEL = "DIESEL",
  FULL = "FULL",
  DEFAULT = "",
}

export enum Profession {
  OFFICIAL = "OFFICIAL",
  RELIGIOUS = "RELIGIOUS",
  OTHERS = "OTHERS",
  COMPANY = "COMPANY",
  DEFAULT = "",
}

export enum PERIODICITY {
  WEEKLY = "WEEKLY",
  MONTHLY = "MONTHLY",
  QUARTERLY = "QUARTERLY",
  BIANNUAL = "BIANNUAL",
  YEARLY = "YEARLY",
  DEFAULT = "",
}

export enum TypeClient {
  NEW_CUSTOMER = "NEW_CUSTOMER",
}
export enum Seniority {
  ZERO_YEAR = "ZERO_YEAR",
}

export enum TypeSouscription {
  AGENT = "AGENT",
}
