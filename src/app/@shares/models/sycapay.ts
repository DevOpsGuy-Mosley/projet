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
