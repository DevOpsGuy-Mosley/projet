import { PaymentMethodeResponse } from "&app/@shares/models/payment.module";
import { Errors } from "./commonDS";
import { CustomerDTO } from "./CustomerDS";
import { Motorcyclequotation, UnderwriterMotor } from "./NonLifeQuoteDs";

export interface SavedSubscriptionResponse {
  contractNumber: string;
  message: string;
}

export class PaymentUpdateAgencyResp {
  policyNumber: string;
  apiStatus: boolean;
  apiErrorDtls: Errors;
}

export class PaymentUpdateAgencyReq {
  codeAgency: string;
  reciptID: string;
  methodePayment: string;
  date: string;
  checkAgencyPolicyRespobj: CheckAgencyPolicyResp;
}

export class PaymentUpdateAgency {
  policyNumber: string;
  codeAgency: string;
  paymentID: string;
  amount: number;
  methodePayment: string;
  date: string;
  typeProduit: string;
}

export class CheckAgencyPolicyResp {
  customerName: string;
  contractNumber: string;
  productName: string;
  email: string;
  phoneNo: string;
  dedlineDate: string;
  effectiveDate: string;
  primePayer: number;
  typeProduit: string;
  contractPaidAgencyObj: ContractPaidAgency;
  apiStatus: boolean;
  otpsend: boolean;
  apiErrorDtls: Errors = {
    errorrCode: "",
    actualError: "",
    errorrTitle: "",
    errorrMessage: "",
  };
}

export interface CheckAgencyPolicyReq {
  agentID: number;
  contractNumber: string;
}

export interface CheckAgencyPolicyValidateOTPResp {
  apiStatus: boolean;
  otpValidated: boolean;
  apiErrorDtls: Errors;
}

export class CheckAgencyPolicyValidateOTPReq {
  agentID = 0;
  contractNumber = "";
  phone = "";
  otp = "";
}

export class ContractPaidAgency {
  contract: Contract;
  customer: Customer;
  mobilePhone: string;
}

export interface Contract {
  agent: Agent;
  deadLineDate: string;
  effectiveDate: string;
  policyNumber: string;
  primePayer: number;
  produit: string;
  typeProduit: string;
}

export interface Agent {
  active: boolean;
  agence: Agence;
  codeaalis: string;
  codeabs: number;
  codearchipel: string;
  codedp: string;
  creation: string;
  email: string;
  id: number;
  lastUpdate: string;
  nameagent: string;
  nomPS: string;
  phone: string;
  synchronisation: string;
  synchronisationStatus: boolean;
  toSynchronise: boolean;
  typeAgent: string;
}

export interface Agence {
  active: boolean;
  codePs: string;
  creation: string;
  id: number;
  lastUpdate: string;
  pointService: string;
  synchronisationStatus: boolean;
}

export interface Customer {
  active: boolean;
  address: string;
  agent: boolean;
  birthplace: string;
  creation: string;
  email: string;
  employer: string;
  id: number;
  idCardNumber: string;
  idCardType: string;
  lastUpdate: string;
  matrimonialStatus: string;
  postalAddress: string;
  profession: string;
  profile: Profile;
  representativeAgent: Representativeagent;
  rib: string;
  telephone: string;
}

export interface Profile {
  accountNumber: string;
  bankCode: string;
  birthdate: string;
  contractNumber: string;
  creation: string;
  email: string;
  firstname: string;
  gender: string;
  idDiapazon: string;
  lastUpdate: string;
  lastname: string;
  oldCustomer: boolean;
  phone: string;
  policyType: string;
  productName: string;
  profileType: string;
  user: User;
  webDiapazonCustomer: boolean;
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

export interface Representativeagent {
  active: boolean;
  agence: Agence;
  codeaalis: number;
  codeabs: number;
  codearchipel: number;
  codedp: string;
  creation: string;
  email: string;
  id: number;
  lastUpdate: string;
  nameagent: string;
  nomPS: string;
  phone: string;
  synchronisation: string;
  synchronisationStatus: boolean;
  toSynchronise: boolean;
  typeAgent: string;
}

export interface GetPolicyContractnoApaReq {
  customerEmail: string;
  productCode: string;
  quoteid: string;
  subscriptionProductType: number;
  buypolicyDocuments: BuypolicyDocuments;
  inputAPA: InputApa;
}

export interface Files {
  content: string;
  doctype: number;
  name: string;
}

export interface InputApa {
  email: string;
  payment: Payment;
  apaUnderwriter: ApaUnderwriter;
  sign: string;
  typeBeneficiaire: string;
  beneficiaries: Beneficiary[];
  codeAgent: string;
}

export interface Payment {
  paymentID: string;
  amount: number;
  date: string;
  status: string;
  channelCode: string;
}

export interface PolicyContractnoApaData {
  customerEmail: string;
  productCode: string;
  subscriptionProductType: number;
  buypolicyDocuments: BuypolicyDocuments;
  inputAPA: InputApa;
  quoteid: string;
}

export interface ApaUnderwriter {
  categorySP: string;
  classSP: string;
  deathCapital: number;
  disabilityCapital: number;
  medicalFees: number;
  deathPremium: number;
  permanentDisabilityPremium: number;
  medicalExpensesPremium: number;
  annualPremium: number;
  accessoryCompany: number;
  tax: number;
  premiumPaid: number;
  effectiveDate: string;
  endDate: string;
  cotationNumber: string;
  ageSouscripteur: string;
}

export interface Beneficiary {
  id?: string;
  gender: string;
  firstname: string;
  lastname: string;
  phone: string;
  email: string;
  birthdate: string;
  percentageOfDistribution: number;
  relationshipCode: string;
}
export interface GetPolicyContractNoResp {
  apiStatus: boolean;
  contractNumber: string;
  apiErrorDtls: Errors;
}
export enum PeriodicityLife {
  MONTHLY,
  QUARTERLY,
  BIANNUAL,
  YEARLY,
}

export enum PeriodicityNonLife {
  MONTHLY,
  QUARTERLY,
  SEMESTERLY,
  YEARLY,
}

export type ankCode = "CI001";
export type bankBranchCode = "10001";

export enum BankInfo {
  BankCode = "CI001",
  BankBranchCode = "10001",
}

export interface healthResponses {
  questionCode: string;
  answer: boolean;
  comment: string;
}

export interface GetPolicyContractnoLifeReq {
  customerEmail: string;
  productCode: string;
  buypolicyDocuments: BuypolicyDocuments;
  subscriptionProductType: number;
  lifeSubscriptionRequest: LifeSubscriptionDTO;
  quoteid: string;
}

export interface Insureds {
  iddocumentNameRecto: string;
  iddocumentNameVerso: string;
  identityDocumentCode: string;
  identityDocumentNumber: string;
  gender: string;
  title: number;
  firstname: string;
  lastname: string;
  phone: string;
  email: string;
  birthdate: string;
  weight: number;
  height: number;
  bloodPressure: string;
  sign: string;
  principal: boolean;
  healthResponses: healthResponses[];
}

export interface Payment {
  paymentID: string;
  amount: number;
  date: string;
  channelCode: string;
  status: string;
}
export interface LifeSubscription {
  subscriberEmail: string;
  planCode: number;
  bankCode: string;
  bankBranchCode: string;
  accountNumber: string;
  monthlyContribution: number;
  annualDeathPremium: number;
  guaranteedCapital: number;
  periodicity: number;
  durationOfContribution: number;
  retirementAge: number;
  insureds: Insureds[];
  beneficiaries: Beneficiary[];
  payment: Payment;
  representativeAgentCode: string;
}
export interface BuyPolicyContractLife {
  customerEmail: string;
  productCode: string;
  quoteid: string;
  buypolicyDocuments: BuypolicyDocuments;
  subscriptionProductType: number;
  lifeSubscriptionRequest: LifeSubscription;
}
export interface BuypolicyDocuments {
  files: File[];
  sign: string;
}

export interface File {
  content: string;
  doctype: number;
  name: string;
}

export interface LifeSubscriptionDTO {
  subscriberEmail: string;
  planCode: number;
  bankCode: string;
  bankBranchCode: string;
  accountNumber: string;
  monthlyContribution: number;
  annualDeathPremium: number;
  guaranteedCapital: number;
  periodicity: string;
  durationOfContribution: number;
  retirementAge: number;
  insureds: Insured[];
  beneficiaries: Beneficiary[];
  payment: Payment;
  representativeAgentCode: string;
}

export interface Insured {
  identityDocumentCode: string;
  principal: boolean;
  sign: string;
  bloodPressure: string;
  weight: number;
  height: number;
  birthdate: string;
  email: string;
  phone: string;
  lastname: string;
  firstname: string;
  title: string;
  gender: string;
  identityDocumentNumber: string;
  healthResponses: HealthResponse[];
}

export interface HealthResponse {
  questionCode: string;
  answer: boolean;
  comment: string;
}

export interface Beneficiary {
  gender: string;
  firstname: string;
  lastname: string;
  phone: string;
  email: string;
  birthdate: string;
  percentageOfDistribution: number;
  relationshipCode: string;
}

export interface Payment {
  paymentID: string;
  amount: number;
  date: string;
  status: string;
  channelCode: string;
}

export interface GetPolicyContractnoautoNonLifeReq {
  quoteid: string;
  customerEmail: string;
  productCode: string;
  LifeSubscriptionRequest?: string;
  subscriptionProductType: number;
  buypolicyDocuments: BuypolicyDocuments;
  inputMotorSubscriptionObj: InputMotorSubscriptionObj;
  inputMotorcycleSubscriptionObj: InputMotorcycleSubscriptionObj;
  inputMotorSubscriptionV3?: InputMotorSubscriptionV3;
}

export interface InputMotorSubscriptionV3
  extends Omit<
    InputMotorSubscriptionObj,
    "motorQuotationSelected" | "subscriptionType"
  > {
  subscriptionType: string;
  refCotation: string;
  indexFormule: string;
  indexAssistance: string;
}

export interface GetPolicyContractnoNonLifeReq {
  customerEmail: string;
  productCode: string;
  subscriptionProductType: number;
  buypolicyDocuments: BuypolicyDocuments;
  inputMotorSubscriptionObj: InputMotorSubscriptionObj;
  inputMotorcycleSubscriptionObj: InputMotorcycleSubscriptionObj;
}

export interface BuypolicyDocuments {
  files: File[];
  sign: string;
}

export interface File {
  content: string;
  doctype: number;
  name: string;
}

export interface InputMotorSubscriptionObj {
  registration: string;
  markVehicle: string;
  modelVehicle: string;
  dateEffective: string;
  email: string;
  payment: Payment;
  motorQuotationSelected: UnderwriterMotor;
  subscriptionType: number;
  codeAgent: string;
  driving: Driving;
  sign: string;
  assure?: Underwriter;
}

export interface Underwriter
  extends Omit<
    CustomerDTO,
    "matrimonialstatus" | "idDiapazon" | "agentCode" | "accountNumber"
  > {
  structure: string;
  title: string;
}

export interface Payment {
  paymentID: string;
  amount: number;
  date: string;
  status: string;
  channelCode: string;
}

export interface Driving {
  categorieDriving: string;
  contact: string;
  firstNameUserLicence: string;
  lastNameUserLicence: string;
  numberLicence: string;
  palceReceived: string;
  receivedDate: string;
}

export interface InputMotorcycleSubscriptionObj {
  registration: string;
  markVehicle: string;
  modelVehicle: string;
  dateEffective: string;
  email: string;
  payment: Payment;
  motorcycleGuaranteeSelected: Motorcyclequotation;
  subscriptionType: number;
  codeAgent: string;
  sign: string;
}

export interface SycapaycontentDTO {
  customerEmail: string;
  productCode: string;
  serializeContents: string;
  amount: number;
  mobileNo: string;
  subscriptionProductType: SubscriptionProductType;
  paymentMethodType: PaymentMethodType;
}

export interface GetSycapaycontentAoutoNonLifReq {
  customerEmail: string;
  productCode: string;
  serializeContents: GetPolicyContractnoautoNonLifeReq;
  amount: number;
  mobileNo: string;
  subscriptionProductType: SubscriptionProductType;
  paymentMethodType: PaymentMethodType;
}

export interface GetSycapaycontentAutoNonLifeReq {
  customerEmail: string;
  productCode: string;
  serializeContents: GetPolicyContractnoautoNonLifeReq;
  amount: number;
  mobileNo: string;
  subscriptionProductType: SubscriptionProductType;
  paymentMethodType: PaymentMethodType;
}

export enum SubscriptionProductType {
  Life = 0,
  Motor = 1,
  MotorCycle = 2,
  APA = 3,
  AutoRenewal = 4,
  SaveLife = 5,
  SaveAuto = 6,
  SaveAPA = 7,
  PunctualPayThirdParty = 8,
  PunctualPayMyContract = 9,
  voyageSubscriptionType = 11,
}
export enum PaymentMethodType {
  MobileSycaPay = 0,
  YUP = 1,
  VISA = 2,
  MasterCard = 3,
}

export interface SycapayHtmlDetealis {
  url: string;
  amount: string;
  token: string;
  sucessurl: string;
  failureurl: string;
  telephonno: string;
  lastname: string;
  firstname: string;
  numcommande: string;
  marchandid: string;
  email: string;
}

export interface GetSycapaycontentResp {
  htmlDetealis: SycapayHtmlDetealis;
  token: string;
  apiStatus: boolean;
  apiErrorDtls: Errors;
}

export interface SycapayDetails {
  url: string;
  actionurl: string;
  checkPayUrl: string;
  mechendid: string;
  apikey: string;
  suceesurl: string;
  filuerurl: string;
  notifurl: string;
  orderID: string;
  ussdOrange: string;
  ussdMtn: string;
  countryWave: string;
  operatorWave: string;
}

export interface GetSycapaycontent {
  details: SycapayDetails;
  apiStatus: boolean;
  apiErrorDtls: Errors;
}

export interface SycapaycontentData {
  customerEmail: string;
  productCode: string;
  serializeContents: PolicyContractnoApaData;
  amount: number;
  mobileNo: string;
  subscriptionProductType: number;
  paymentMethodType: number;
}

export interface GetPurchasePolicyDetailsReq {
  orderid: string;
}

export interface GetPurchasePolicyDetailsResp {
  paymentStatus: boolean;
  contractNo: string;
  apiStatus: boolean;
  apiErrorDtls: Errors;
}

export interface ConcludSubsLife {
  cutomerEmailId: string;
  quoteID: string;
  docTypeName: string;
  totalAmount: number;
  productCode: number;
  buypolicyDocuments: BuypolicyDocuments;
  lifeSubscriptionRequestObj: LifeSubscriptionDTO;
}

export enum BeneficiaryType {
  LEGAL = "LEGAL",
  BENEFICIAIRE = "BENEFICIAIRE",
}

export enum PaymentFees {
  MEMBERSHIP_FEES = 10000,
  APA_MEMBERSHIP_FEES = 0,
  PROTECTA_MEMBERSHIP_FEES = 5000,
}

export interface Sycapaycontent {
  customerEmail: string;
  productCode: string;
  serializeContents: PolicyContractnoApaData;
  amount: number;
  mobileNo: string;
  subscriptionProductType: number;
  paymentMethodType: number;
}

export interface SycapaycontentPension {
  customerEmail: string;
  productCode: string;
  serializeContents: LifeSubscriptionDTO;
  amount: number;
  mobileNo: string;
  subscriptionProductType: number;
  paymentMethodType: number;
}
export interface PaymentValueFrmForms {
  totamt: string;
  quoteId: string;
  telephone: string;
  emailpayeur: string;
  customerID: number;
  firstname: string;
  lastname: string;
  productname: string;
  paymentMethodType: number;
  montant: number;
  membershipFee: number;
  operatorfee: number;
  productType: number;
  comPayer?: number;
  numeroCotation?: string;
  paymentData?: PaymentMethodeResponse;
}

export interface SaveBeforePaymentResp {
  details: {
    orderID: string;
    ussdOrange: string;
    ussdMtn: string;
  };
  apiStatus: boolean;
  apiErrorDtls: Errors;
}

export enum PaymentMethodCode {
  MOBILE = "MP001",
  VISA = "MP002",
}
