import { Files } from "&app/agent-modules/models/subscriptionDS";

export interface SubmitAutoClaimInfo {
  PolicyNotfromDiapazon: boolean;
  CustomerID: number;
  CustomerEmailID: string;
  InsuredEmailID: string;
  InsuredPhone: string;
  CustomerComments: string;
  PolicyNo: string;
  PolicyProductName: string;
  RelationType: ClaimRelTyp;
  ReltionshipCode: string;
  ClaimType: ClaimTypes;
  productName: ProductName;
  files: Files[];
  SLACategory: SLAMasterCategoryType;
  basicClaimInfo: BasicAutoClaimInfo;
  declarentPersonalInfo: DeclarentPersonalInfo;
}

export enum ClaimTypes {
  TotalRedemption = 1,
  Retirement = 2,
  IAD = 3,
  PartialBuyback = 4,
  Death = 5,
  Garanties = 6,
  AmountRule = 7,
  Delay = 8,
  AutoClaim = 9,
  Loss = 10,
}

export enum ClaimRelTyp {
  Self,
  Beneficiary,
}

export enum ProductName {
  AZAssurRetraite,
  AZAssurSolidas,
  AZAssurEtudes,
  AZAssurProtecta,
  AZAssuranceAuto,
  AZMOTO,
  AZAPA,
  AZAssurCanalPlus,
  AZTravel,
}

export enum SLAMasterCategoryType {
  ACCIDENT,
  AddPolicy,
  AUTO,
  FUNERAL,
  Information,
  MOTO,
  SAVING,
  Complaint,
  CANALFIRE,
}

export interface BasicAutoClaimInfo {
  Registration: string;
  Age: string;
  Vehiclebrand: string;
  Formula: string;
  Licensenumber: string;
  ConductName: string;
  Category: string;
  AddressResidence: string;
  TypeAccident: string;
  date: string;
  Time: string;
  Location: string;
  Circumstances: string;
  visibledamage: string;
  AnyoneElseInjured: boolean;
  InjuredDetailsList: InjuredDetails[];
  FirstName: string;
  LastName: string;
  ReasonforClaim: string;
  Agency: string;
  DateIAD: string;
  BankAccountNumber: string;
}

export interface InjuredDetails {
  Name: string;
  PhoneNumber: string;
}

export interface DeclarentPersonalInfo {
  FirstName: string;
  LastName: string;
  RelationwithInsured: string;
  Phone: string;
  EmailId: string;
}
