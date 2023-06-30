export interface LifeQuoteProtectarespReq {
    agentId: number;
    genderType: Gender;
    capital_garanti: number;
    dob: string;
}
export enum Gender {
    Male,
    Female
}


export interface LifeQuoteProtectaresp {
    apiStatus: boolean;
    lifeQuoteProtectaQouteCalcsobj: LifeQuoteProtectaQouteCalcs;
    lifeQuoteProtectarespReqObj: LifeQuoteProtectarespReq;
    apiErrorDtls: Errors;
}
export interface Errors {
    errorrCode: string;
    actualError: string;
    errorrTitle: string;
    errorrMessage: string;
}

export interface LifeQuoteProtectaQouteCalcs {
    genderType: Gender;
    productcode: number;
    planCode: number;
    subscriptionType: QuoteSubscriptionType;
    date_simulation: string;
    age_ret: number;
    age_act: number;
    date_naissance: string;
    capital_garanti: number;
    duree_en_annee: number;
    prime_annuelle: number;
    tX_GEST: number;
    quoteReferenceValuesObj: QuoteReferenceValues;
}
export enum QuoteSubscriptionType {
    Contribution,
    Benefits
}
export interface QuoteReferenceValues {
    autoKey: number;
    productName: string;
    nUM_PROD: number;
    planName: string;
    nUM_REGIME: number;
    tX_GEST: number;
    tX_ACQ: number;
    tX_CHARG: number;
    tX_TAXE: number;
    pRIME_DC_AN: number;
    pRIME_TIRAGE: number;
    tXINT_SIMUL: number;
    initialContribution: number;
    term_yrs: number;
    quoteValidity: number;
    renteFuneral: number;
}



export interface SaveProtectaQuoteValuesReq {
    customerEmail: string;
    lifeQuoteProtectarespObj: LifeQuoteProtectaresp;
}

export interface SaveLifeQuoteValuesResp {
    quoteID: number;
    apiStatus: boolean;
    apiErrorDtls: Errors;
}