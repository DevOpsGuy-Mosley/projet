import { Errors } from "./commonDS";

export interface LifeQuoteCalcResponseValues {
    gender: Gender;
    subscriptionType: QuoteSubscriptionType;
    product: string;
    plan: number;
    curntContr: number;
    newContr: number;
    contrDifference: number;
    termSavWthCurntContr: number;
    termSavWthNewContr: number;
    termSavDifference: number;
    accumulationWthCurntContr: number;
    accumulationWthNewContr: number;
    accumulationDifference: number;
    annualdeathpremium: number;
    actualAge: number;
    remainingYears: number;
    remainingMonths: number;
    termofcontract: string;
    loadingrate: number;
    revaluationrate: number;
    benefitsContr: number;
    benefitTermSav: number;
    benefitAccumulation: number;
    benefitoldContr: number;
    benefitNewContr: number;
    benefitContrDifference: number;
    lifeQuoteCalcinputsObj: LifeQuoteCalcinputs;
    lifeQuoteCalculatedValuesObj: AZAssurProductQouteCalcs;
    apiStatus: boolean;
    apiErrorDtls: Errors;
}

export interface LifeQuoteCalcRequest {
    agentId: number;
    lifeQuoteCalcinputsobj: LifeQuoteCalcinputs;
}

export interface LifeQuoteCalcinputs {
    gender: Gender;
    subscriptionType: QuoteSubscriptionType;
    productcode: number;
    plancode: number;
    haveExistingpolicy: boolean;
    initialContribution: number;
    benafitsAmount: number;
    curntMonthContribution: number;
    newMonthContribution: number;
    dOB: string;
    retirementAge: number;
    contributionStartDate: string;
}

export enum QuoteSubscriptionType {
    Contribution,
    Benefits
}

export enum Gender {
    Male,
    Female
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

export interface SaveQuoteReturn {
    quoteAutoKey: number;
}

export interface AZAssurProductQouteCalcs {
    haveExistingpolicy: boolean;
    genderType: Gender;
    productCode: number;
    plansCode: number;
    subscriptionType: QuoteSubscriptionType;
    date_simulation: string;
    age_ret: number;
    age_act: number;
    date_naissance: string;
    apport: number;
    cot_old: number;
    cot_deces: number;
    cot_new: number;
    terme: string;
    date_deb_cot: string;
    tx_charg: number;
    tx_reval: number;
    i_an: number;
    i_mois: number;
    i_quart: number;
    uo_old: number;
    uo_new: number;
    q_mois: number;
    q_an: number;
    duree_cot_rest: number;
    duree_garDC_restante: number;
    cot_dec_reval: number;
    cotAmountCurrent: number;
    cotAmountNew: number;
    cotAmountDiff: number;
    cotTermSavingsCur: number;
    cotTermSavingsNew: number;
    cotTermSavingsDiff: number;
    cotAccumulationCur: number;
    cotAccumulationNew: number;
    cotAccumulationDiff: number;
    epargne_terme: number;
    benefitsCot_new: number;
    benefitsContri_diff: number;
    quoteReferenceValuesObj: QuoteReferenceValues;
}

export interface AZAssurProtectaProductQouteCalcs {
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


export interface SaveLifeQuoteValuesResp {
    quoteID: number;
    apiStatus: boolean;
    apiErrorDtls: Errors;
}

export interface SaveLifeQuoteValuesReq {
    customerEmail: string;
    lifeQuoteCalcResponseValuesObj: LifeQuoteCalcResponseValues;
}