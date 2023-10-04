import { Errors } from "./commonDS";
import { SLAMasterCategoryType } from "./QueryDS";
import {MotorProductType} from "./NonLifeQuoteDs"



export interface FaqInfo {
    faqID: number;
    sectionName: string;
    faqQuestionEnglish: string;
    faqResponseEnglish: string;
    faqQuestionFrench: string;
    faqResponseFrench: string;
}

export interface FaqSectionInfo {
    sectionName: string;
    sectionNameEnglish: string;
    sectionNameFrench: string;
    faqList: FaqInfo[];
}

export interface FaqTypeInfo {
    name: string;
    faqSectionInfoList: FaqSectionInfo[];
}

export interface FaqMaster {
    faqTypeInfoList: FaqTypeInfo[];
}

export enum ProductName {
    AZAssurRetraite,
    AZAssurSolidas,
    AZAssurEtudes,
    AZAssurProtecta,
    AZAssuranceAuto,
    AZMOTO,
    AZAPA
}

export enum SubmitRequestTypes {
    Update,
    Claim,
    Service
}

export interface FileUploadResponse {
    filepath: string;
    status: string;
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
    Loss = 10
}

export enum ClaimTypesFr {
    RachatTotal = 1,
    Retraite = 2,
    IAD = 3,
    RachatPartiel = 4,
    Décès = 5,
    Garanties = 6,
    MontantRègle = 7,
    Délais = 8,
    Déclarerunsinistre = 9,
    Loss = 10
}
export interface SubmitClaimInfoResp {
    apiStatus: boolean;
    claimSubmitted: boolean;
    apiErrorDtls: Errors;
}

export interface SubmitAPAClaimInfo {
    customerID: number;
    customerEmailID: string;
    customerComments: string;
    policyNo: string;
    policyProductName: string;
    firstName: string;
    lastName: string;
    reasonforClaim: string;
    dateIAD: string;
    location: string;
    time: string;
    date: string;
    typeofdamage: string;
    circumstances: string;
    declarantname: string;
    declarantcontact: string;
    declarantsemail: string;
    relationship: string;
    sLACategory: SLAMasterCategoryType;
    productName: ProductName;
    claimType: ClaimTypes;
    files: Files[];
}

export enum ClaimPaymentChoices {
    CrossedCheck,
    Checknotcrossed,
    BankTrnsfer,
    MobileMoney
}

export interface ClaimPaymentDetels {
    mobileNumber: string;
    bankname: string;
    agency: string;
    bankAcctNumber: string;
    claimPaymentChoices: ClaimPaymentChoices;
}

export interface PartialBuyBackDetails {
    pledge: boolean;
    reasonOfReq: string;

}

export interface BasicClaimInfo {
    firstName: string;
    lastName: string;
    reasonforClaim: string;
    agency: string;
    dateIAD: string;
    bankAccountNumber: string;
    partialBuybackAmount: number;
}

export enum ClaimRelType {
    Self,
    Beneficiary
}

export interface DeathandIADClaimInfo {
    firstName: string;
    lastName: string;
    beneficiaryFirstName: string;
    beneficiaryLastName: string;
    linkwithInsured: string;
    beneficiaryTelephone: string;
    beneficiaryEmailId: string;
    contractName: string;
    numberofContract: string;
    dateofDeath: string;
}

export interface SubmitAutoClaimInfo {
    customerID: number;
    customerEmailID: string;
    customerComments: string;
    policyNo: string;
    policyProductName: string;
    relationType: ClaimRelType;
    claimType: ClaimTypes;
    productName: ProductName;
    sLACategory: SLAMasterCategoryType;
    files: Files[];
    basicClaimInfo: BasicAutoClaimInfo;
}

export interface BasicAutoClaimInfo {
    registration: string;
    age: string;
    vehiclebrand: string;
    formula: string;
    licensenumber: string;
    conductName: string;
    category: string;
    addressResidence: string;
    typeAccident: string;
    date: string;
    time: string;
    location: string;
    circumstances: string;
    visibledamage: string;
    anyoneElseInjured: boolean;
    nameAddressInjuredlist: string[];
    firstName: string;
    lastName: string;
    reasonforClaim: string;
    agency: string;
    dateIAD: string;
    bankAccountNumber: string;
}

export interface SubmitClaimInfo {
    customerID: number;
    customerEmailID: string;
    customerComments: string;
    policyNo: string;
    policyProductName: string;
    relationType: ClaimRelType;
    claimType: ClaimTypes;
    productName: ProductName;
    sLACategory: SLAMasterCategoryType;
    files: Files[];
    basicClaimInfo: BasicClaimInfo;
    deathandIADClaimInfo: DeathandIADClaimInfo;
    partialBuyBackDetails: PartialBuyBackDetails;
    claimPaymentDetels: ClaimPaymentDetels;
}

export interface UploadFileRequest {
    contractNo: string;
    customerId: string;
    files: Files[];
    productName: string;
    type: UploadFileType;
}

export enum UploadFileType {
    UNDERWRITING,
    AMENDMENT,
    CLAIMS
}

export interface Files {
    content: string;
    doctype: DocType;
    name: string;
}

export enum DocType {
    XLSX,
    XLS,
    DOCX,
    PDF,
    JPG,
    PNG
}

export interface UploadFileResponse {
    filepath: string;
    status: string;
}

export interface ProfilePolicyUserDetails {
    email: string;
}

export interface DMWAllProductsDetailsResp {
    apiStatus: boolean;
    apiErrorDtls: Errors;
    dMWAllProductsDetails: DMWAllProductsDetails;
}

export interface DMWAllProductsDetails {
    bancaProducts: BancaProductDtls[];
    directProducts: DirectProductDtls;
}

export interface BancaProductDtls {
    bankCode: string;
    bankName: string;
    catalog: DirectProductDtls;
}

export interface DirectProductDtls {
    auto: DMWProductCatalog[];
    saving: DMWProductCatalog[];
    accident: DMWProductCatalog[];
    moto: DMWProductCatalog[];
    funeral: DMWProductCatalog[];
    habitation: DMWProductCatalog[];
}

export interface DMWProductCatalog {
    productCode: number;
    productKey: string;
    productName: string;
    category: string;
}

export interface FaqListParam {
    agentCode: number;
}

export interface FaqDetailsRep {
    faqMaster: FaqMaster;
    apistatus: boolean;
    apiErrorDtls: Errors;
}

export interface FaqMaster {
    faqTypeInfoList: FaqTypeInfo[];
}


//Queries & claims

export interface QueriesDetails {
    requestID: string;
    requestDate: Date;
    category: string;
    subCategory: string;
    customerName: string;
    customerEmail: string;
    status: string;
    phoneNumber: string;
    customerQuery:string;

  }

  export interface QueriesDetailsRep {
    queriesDetailsList: QueriesDetails[];
    apistatus: boolean;
    apiErrorDtls: Errors;
  }

  export interface ClaimDetails {
    requestID: string;
    requestDate: string;
    category: string;
    subCategory: string;
    customerName: string;
    customerEmail: string;
    status: string;
    phoneNumber: string;
    product: string;
    policyNo: string;
  }


  export interface ClaimDetailsRep {
    claimDetailsList: ClaimDetails[];
    apistatus: boolean;
    apiErrorDtls: Errors;
  }


  export interface ClaimsListParam {
    date: string;
  }

  export interface QueriesListParam {
    date: string;
  }
export interface GetVechDetailsParam {
  agentID: string;
  type: MotorProductType;
}

export interface VechDetails {
  vehicleDtls: Vehicle[];
  apistatus: boolean;
  apiErrorDtls: Errors;
}

export interface Vehicle {
  make: string;
  model: string[];
}
