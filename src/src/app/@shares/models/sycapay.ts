import { PaymentMethodeResponse } from "./payment.module";

export interface SycapayPaymentDTO {
  marchandid: string;
  token: string;
  telephone: string;
  name: string;
  pname: string;
  urlnotif: string;
  montant: string;
  currency: string;
  numcommande: string;
  otp?: string;
  pays?: string;
  operateurs?: string;
}

export type sycapayOperator = "MoovCI" | "MtnCI" | "WaveSN";

export interface SycapayPaympent {
  code: number;
  message: string;
  transactionId: string;
  paiementId: string;
  mobile: string;
  orderId: string;
  amount: string;
  operator: sycapayOperator;
}

export type sycapayStatusMessage = "PENDING STATUS" | "SUCCESS PAYMENT";

export interface SycapayStatus {
  code: number;
  message: sycapayStatusMessage;
  montant: string;
  amount: string;
  orderId: string;
  transactionID: string;
  paiementId: null;
  mobile: string;
  date: string;
  operator: string;
}

export interface AutheSycapayHeader {
  merchandid: string;
  apiKey: string;
  requestDataFormat: string;
  responseDataFomat: string;
}

export interface StartMobilePaymentDto {
  telephone: string;
  name: string;
  pname: string;
  montant: string;
  currency: string;
  numcommande: string;
  otp?: number;
  pays?: string;
  operateurs?: string;
  productType: number;
  paymentMethodType: number;
}

export interface StartMobilePaymentResp {
  amount: string;
  code: number;
  contact: string;
  message: string;
  mobile: string;
  montant: string;
  operator: string;
  orderId: string;
  paiementID: string;
  provider: string;
  purchaseinfo: string;
  reference: string;
  status: string;
  timestampp: string;
  token: string;
  transactionID: string;
  url: string;
}

export interface PaymentProcessData {
  formValues: {
    paymentForms: { paymentNumber: string };
    subscriptionForms: { fullName: string };
  };
  comPayer: number;
  numeroCotation: string;
  premiumTotalPayer: number;
  productType: number;
  customerID?: number;
  quoteId?: number;
  response: {
    orderID: string;
    ussdOrange: string;
    ussdMtn: string;
  };
  paymentmethodeData: PaymentMethodeResponse;
}

export interface CheckPaymentStatusRes {
  code: number;
  message: string;
  montant: string;
  amount: string;
  orderId: string;
  transactionID: string;
  paiementID: string;
  mobile: string;
  date: string;
  operator: string;
  transactionid?: string;
  referenceid?: string;
}

export interface ContratNumberLifeDto {
  customerID: number;
  quoteId: number;
  orderID: string;
  paymentID: string;
  paymentRef: string;
  numeroCotation: string;
  subscriptionProductType: number;
}

export interface GetContratAndCommissionResponse {
  resultCommissionPayment: ResultCommissionPayment;
  apiResponse: GetContratResponse;
}
export interface GetContratResponse {
  status: string;
  data: GetContratResponseData;
  message: string;
}

export interface GetContratResponseData {
  apiStatus: boolean;
  contractNumber: string;
  contractInformation: null;
  isPayable: boolean;
  productCode: null;
  moCommission: CommissionInfos;
}

export interface CommissionInfos {
  canal: string;
  numeroPayment: string;
  codeAgent: string;
  nomAgent: string;
  taux: string;
  comPayer: number;
}

export interface ResultCommissionPayment {
  value: ResultCommissionPaymentValue;
  formatters: [];
  contentTypes: [];
  declaredType: string;
  statusCode: number;
}

export interface ResultCommissionPaymentValue {
  code: number;
  status: string;
  datetransfer: string;
  service: string;
  montant: string;
  referenceid: string;
  transactionid: string;
  contact: string;
  orderid: string;
  description: string;
}

export interface ContratNumberLifeResp {
  apiStatus: boolean;
  contractNumber: string;
  apiErrorDtls: {
    errorrCode: string;
    actualError: string;
    errorrTitle: string;
    errorrMessage: string;
  };
}

export interface StartPaymentResp {
  url: string;
  transactionID: string;
  orderId: string;
  purchaseinfo: string;
  code: number;
  message: string;
  paiementID: string;
  mobile: string;
  amount: string;
  provider: string;
  timestampp: string;
  status: string;
  montant: string;
  contact: string;
  token: string;
  reference: string;
  operator: string;
  transactionid?: string;
  referenceid?: string;
}

export interface ChapChapContratNumberDto {
  numeroCotation: string;
  paymentRef: string;
  subscriptionProductType: number;
}

export interface StartCommitionMobilePaymentDto {
  cotationNumber: string;
  paymentID: string;
  orderID: string;
  paymentRef: string;
  subscriptionProductType: number;
  isChapChapCommission: boolean;
  taux: string;
  comPayer: number;
}

export interface StartCommitionMobilePaymentResp {
  code: number;
  status: string;
  description: string;
  amount: number;
  transactionid?: string;
  currency: string;
  contact?: string;
  referencetransfer: string;
  data: string;
  orderID: string;
  montant?: string;
  datetransfer?: string;
}

export interface CheckChapChapPaymentResp {
  code: number;
  status: string;
  datetransfer: string;
  service: string;
  montant: string;
  referenceid: string;
  transactionid: string;
  contact: string;
  orderid: string;
  details: string;
}
