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

export enum Energy {
  DIESEL = "DIESEL",
  FULL = "FULL",
  DEFAULT = "",
}
