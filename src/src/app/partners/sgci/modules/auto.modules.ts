import { PartnerClient } from "./partner-client.module";

export interface SGCIAutoCalculateQuote {
  partnerClient: PartnerClient;
  inputsMotor: SGCIinputsMotor;
}

export interface SGCIinputsMotor {
  profession: string;
  energie: string;
  puissance: number;
  legalQuality: string;
  dmc: string;
  valeurNeuve: number;
  valeurVenale: number;
  nbrePlace: number;
  typeClient: string;
  seniority: string;
  periodicity: string;
  effectiveDate: string;
  authorClaim: string;
  email: string;
  protectionGPS: string;
  toitPanoramique: string;
  ipt: string;
  vtc: string;
}
