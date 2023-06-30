import { Beneficiary, PolicyPeriodicity, Gender, Periodicity, Errors } from "./commonDS";

export interface ProfilePoliciesResp {
    lifePolicies: LifePolicy[];
    nonLifeMotorPolicies: NonLifeMotorPolicy[];
}

export interface LifePolicy {
    accessoryFees: number;
    accountNumber: string;
    agent: RepresentativeAgent;
    beneficiary: Beneficiary[];
    annualPremium: number;
    bank: Bank;
    bankBranch: BankBranch;
    contractNumber: string;
    creation: string;
    dateOfEffect: string;
    dateEndEffect: string;
    durationOfContribution: number;
    funeralPremium: number;
    guaranteedCapital: number;
    id: number;
    lastUpdate: string;
    legalSuccessor: boolean;
    methodOfPayment: MethodOfPayment;
    option: Option;
    periodicity: PolicyPeriodicity;
    plan: Plan;
    policyStatus: PolicyStatus;
    premium: number;
    profile: Profile;
    retirementAge: number;
    ribKey: string;
    serialNumber: string;
    subscriberNumber: number;
    synchronisation: string;
    synchronisationStatus: boolean;
    tax: number;
    toSynchronise: boolean;
    cir: number;
    cir_of_date: string;
    contractGroup: boolean;
    countOfContribution: number;
    subscriber: Subscriber;
    insured: Insured;
    employeParty: number;
    entrepriseParty: number;
    suspend: boolean;
    pledgeFlag: boolean;
    payBackFlag: boolean;
}

export interface Insured {
    id: number;
    insuredNumber: number;
    gender: Gender;
    title: Title;
    firstname: string;
    lastname: string;
    birthdate: string;
    birthplace: string;
    height: number;
    weight: number;
    bloodPressure: string;
    phone: string;
    email: string;
    address: string;
    sign: string;
    profession: string;
    employer: string;
    principal: boolean;
    creation: string;
    lastUpdate: string;
    toSynchronise: boolean;
    synchronisation: string;
    synchronisationStatus: boolean;
    policy: Policy;
    matrimonialstatus: string;
    postalAddress: string;
    rib: string;
    structure: string;
    idNumber: string;
    idCardType: IDCardType;
}

export enum Title {
    MISTER = 1,
    MISSES = 2,
    MISS = 3,
    CORPORATION = 4,
    FIRM = 5,
    ESTABLISHMENT = 6,
    DOCTOR = 7,
    MASTER = 8,
    PROFESSOR = 9,
    COMRADE = 10,
    COMPANY = 11,
    GROUP = 12,
    PRESIDENT = 13,
    GENERAL = 14,
    COMMANDER = 15,
    LIEUTENANT = 16,
    COLONEL = 17,
    WARRANT_OFFICER = 18,
    CORPORAL = 19,
    LIEUTENANT_COLONEL = 20,
    SERGEANT = 21,
    MARSHAL = 22,
    MONSIGNOR = 23,
    CARDINAL = 24,
    BISHOP = 25,
    PASTOR = 26,
    DEFAULT = 27
}

export interface Policy {
    accessoryFees: number;
    agent: RepresentativeAgent;
    annualPremium: number;
    bank: Bank;
    bankBranch: BankBranch;
    contractNumber: string;
    formula: string;
    id: number;
    methodOfPayment: MethodOfPayment;
    policyStatus: PolicyStatus;
    profile: Profile;
    subscriber: Subscriber;
    tax: number;
    accountNumber: string;
    serialNumber: string;
    durationOfContribution: number;
    dateOfEffect: string;
    ribKey: string;
    dateEndEffect: string;
    premium: number;
    periodicity: Periodicity;
    creation: string;
    lastUpdate: string;
    toSynchronise: boolean;
    synchronisation: string;
    synchronisationStatus: boolean;
}

export enum IDCardType {
    CNI,
    PASSPORT,
    PERMIS,
    ATTESTATION,
    NON_DEFINI
}

export interface Subscriber {
    id: number;
    birthplace: string;
    address: string;
    profession: string;
    employer: string;
    active: boolean;
    creation: string;
    lastUpdate: string;
    profile: Profile;
    agent: boolean;
    representativeAgent: RepresentativeAgent;
    postalAddress: string;
    matrimonialStatus: string;
    rib: string;
    telephone: string;
    email: string;
    idCardType: IDCardType;
    idCardNumber: string;
}
export interface AnnexeQuotation {
    active: boolean;
    assistance: string;
    immatriculation: string;
    motorPower: string;
    energy: string;
    numberSeats: string;
    valeurNeuve: number;
    valeurVenale: number;
    bonus: string;
    id: number;
    marque: string;
    modele: string;
    redComm: string;
    registration: string;
    deathCapital: number;
    disabilityCapital: number;
    medicalFees: number;
  }

  export interface NonLifeMotorPolicy {
    accessoryFees: number;
    annexe: AnnexeQuotation;
    accountNumber: string;
    agent: RepresentativeAgent;
    annualPremium: number;
    bank: Bank;
    bankBranch: BankBranch;
    cedeaoFees: number;
    contractNumber: string;
    contributorFees: number;
    creation: string;
    dateOfEffect: string;
    dateEndEffect: string;
    durationOfContribution: number;
    id: number;
    lastUpdate: string;
    methodOfPayment: MethodOfPayment;
    motorGuaranteeFund: number;
    periodicity: PolicyPeriodicity;
    policyStatus: PolicyStatus;
    premium: number;
    profile: Profile;
    product: Product;
    ribKey: string;
    serialNumber: string;
    synchronisation: string;
    synchronisationStatus: boolean;
    tax: number;
    toSynchronise: boolean;
    totalPremium: number;
    totalPremiumTobePaid: number;
    subscriber: Subscriber;
    insured: Insured;
    beneficiary: Beneficiary[];
    formula: string;
    mandatoryGuarantes: WarrantyMotor[];
    optionalGuarantes: WarrantyMotor[];
}

export interface WarrantyMotor {
  id: number;
  garantie: string;
  montant: number;
  obligatoire: number;
  indexGarOP: boolean;
  refs: string;
  mttc: number;
  mtax: number;
}

export interface RepresentativeAgent {
    active: boolean;
    code: number;
    codeaalis: number;
    codeabs: number;
    codearchipel: number;
    codedp: string;
    creation: string;
    email: string;
    id: number;
    lastUpdate: string;
    nameagent: string;
    phone: string;
    synchronisation: string;
    synchronisationStatus: boolean;
    toSynchronise: boolean;
}

export interface Bank {
    id: number;
    code: string;
    codeAalis: string;
    codeArchipel: string;
    acronym: string;
    label: string;
    active: boolean;
    creation: string;
    lastUpdate: string;
}

export interface BankBranch {
    bank: Bank;
    id: number;
    code: string;
    codeAalis: string;
    codeArchipel: string;
    label: string;
    active: boolean;
    creation: string;
    lastUpdate: string;
    toSynchronise: boolean;
    synchronisation: string;
    synchronisationStatus: boolean;
}

export interface MethodOfPayment {
    active: boolean;
    code: string;
    codeAalis: string;
    codeArchipel: string;
    id: number;
    label: string;
}

export interface Option {
    capital: number;
    code: number;
    creation: string;
    duration: number;
    formula: Formula;
    id: number;
    label: string;
    periodicity: PolicyPeriodicity;
    premium: number;
}

export interface Formula {
    code: number;
    creation: string;
    id: number;
    label: string;
    product: Product;
}

export interface Product {
    active: boolean;
    id: number;
    label: string;
    operationEntity: OperationEntity;
    productType: ProductType;
}

export interface OperationEntity {
    active: boolean;
    code: number;
    creation: string;
    id: number;
    label: string;
}

export interface ProductType {
    active: boolean;
    code: string;
    creation: string;
    id: number;
    label: string;
    lastUpdate: string;
}

export interface Plan {
    code: number;
    active: boolean;
    formula: Formula;
    id: number;
    label: string;
    productModel: ProductModel;
}

export interface ProductModel {
    id: number;
    code: number;
    label: string;
    productType: ProductType;
    adhesionFees: number;
    acquisitionFees: number;
}

export interface LifeProduct {
    active: boolean;
    code: number;
    id: number;
    label: string;
    lifeProductType: LifeProductType;
    operationEntity: OperationEntity;
    productType: ProductType;
}

export enum LifeProductType {
    SAVINGS,
    MIXED,
    DEATH
}

export interface PolicyStatus {
    active: boolean;
    code: number;
    codeAalis: string;
    codeArchipel: string;
    creation: string;
    id: number;
    label: string;
}

export interface Profile {
    birthdate: string;
    contractNumber: string;
    creation: string;
    email: string;
    firstname: string;
    gender: Gender;
    idDiapazon: string;
    lastUpdate: string;
    lastname: string;
    phone: string;
    policyType: string;
    productName: string;
    profileType: ProfileType;
    user: User;
}

export enum ProfileType {
    CUSTOMER,
    AGENT
}

export interface User {
    active: boolean;
    creation: string;
    id: number;
    lastUpdate: string;
    password: string;
    roles: string;
    username: string;
}

export interface UserAddPolicyParam {
    customerID: number;
    addPolicyDetails: DiapazonAddPolicy;
}

export interface DiapazonAddPolicy {
    contractBank: boolean;
    idDiapazon: string;
    codeBank: string;
    bankAccountNumber: string;
    productName: string;
    policyType: string;
    policyNumber: string;
    inceptionDate: string;
    premiumAmount: number;
    frequencyPayment: string;
    beneficiaries: Beneficiary[];
}

export interface UserAddPolicyV2Param {
    customerID: number;
    acessCodVerified: boolean;
    acessCodFailed: boolean;
    addPolicy: AddPolicyV2;
}

export interface AddPolicyV2 {
    profileEmail: string;
    productKey: string;
    policyType: string;
    policyNumber: string;
    insuredBirthdate: string;
    bankReferencesAttached: boolean;
    codeBank: string;
    bankAccountNumber: string;
}

export interface AddPolicyV2RequestResp {
    iddiapazon: string;
    message: string;
    phone: string;
}

export interface AddPolicyV2RequestInfo {
    accessCode: string;
    statusMessage: boolean;
    apiErrorDtls: Errors;
}

export interface AddPolicyV2ExceutionResp {
    code: string;
    message: string;
}

export interface AddPolicyV2ExceutionRespInfo {
    statusMessage: boolean;
    exceutionResp: AddPolicyV2ExceutionResp;
    apiErrorDtls: Errors;
}

export interface ProfileTempPolicies {
    lifePolicies: TempLifePolicy[];
    nonLifeMotorPolicies: TempNonLifeMotorPolicy[];
}

export interface TempLifePolicy {
    accessoryFees: number;
    accountNumber: string;
    agent: RepresentativeAgent;
    beneficiary: Beneficiary[];
    annualPremium: number;
    bank: Bank;
    bankBranch: BankBranch;
    contractNumber: string;
    creation: string;
    dateOfEffect: string;
    dateEndEffect: string;
    durationOfContribution: number;
    funeralPremium: number;
    guaranteedCapital: number;
    id: number;
    lastUpdate: string;
    legalSuccessor: boolean;
    methodOfPayment: MethodOfPayment;
    option: Option;
    periodicity: PolicyPeriodicity;
    plan: Plan;
    policyStatus: PolicyStatus;
    premium: number;
    profile: Profile;
    retirementAge: number;
    ribKey: string;
    serialNumber: string;
    subscriberNumber: number;
    synchronisation: string;
    synchronisationStatus: boolean;
    tax: number;
    toSynchronise: boolean;
    cir: number;
    cir_of_date: string;
    contractGroup: boolean;
    countOfContribution: number;
    subscriber: Subscriber;
    insured: Insured;
}

export interface TempNonLifeMotorPolicy {
    accessoryFees: number;
    accountNumber: string;
    agent: RepresentativeAgent;
    annualPremium: number;
    annexe: AnnexeQuotation;
    bank: Bank;
    bankBranch: BankBranch;
    cedeaoFees: number;
    contractNumber: string;
    contributorFees: number;
    creation: string;
    dateOfEffect: string;
    dateEndEffect: string;
    durationOfContribution: number;
    id: number;
    lastUpdate: string;
    methodOfPayment: MethodOfPayment;
    motorGuaranteeFund: number;
    periodicity: PolicyPeriodicity;
    policyStatus: PolicyStatus;
    premium: number;
    profile: Profile;
    product: Product;
    ribKey: string;
    serialNumber: string;
    synchronisation: string;
    synchronisationStatus: boolean;
    tax: number;
    toSynchronise: boolean;
    totalPremium: number;
    totalPremiumTobePaid: number;
}

export interface AnnexeQuotation {
    active: boolean;
    bonus: string;
    id: number;
    marque: string;
    modele: string;
    policy: TempPolicy;
    redComm: string;
    registration: string;
}

export interface TempPolicy {
    accessoryFees: number;
    agent: RepresentativeAgent;
    annualPremium: number;
    bank: Bank;
    bankBranch: BankBranch;
    contractNumber: string;
    formula: string;
    id: number;
    methodOfPayment: MethodOfPayment;
    policyStatus: PolicyStatus;
    profile: Profile;
    subscriber: Subscriber;
    tax: number;
    product: Product;
    accountNumber: string;
    serialNumber: string;
    durationOfContribution: number;
    dateOfEffect: string;
    ribKey: string;
    dateEndEffect: string;
    premium: number;
    periodicity: Periodicity;
    creation: string;
    lastUpdate: string;
    toSynchronise: boolean;
    synchronisation: string;
    synchronisationStatus: boolean;
}
