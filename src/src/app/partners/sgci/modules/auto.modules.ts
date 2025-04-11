import { FormControl, FormGroup } from "@angular/forms";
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

export interface AutoSubscriptionFormsSteperForms {
  partnerInfoForms: FormGroup<PartnerInfoForms>;
  vehicleInfoForms: FormGroup<VehicleInfoForms>;
}

export interface PartnerInfoForms {
  codePartner: FormControl<string>;
  namePartner: FormControl<string>;
}

export interface VehicleInfoForms {
  make: FormControl<string>;
  model: FormControl<string>;
  registrationno: FormControl<string>;
  chassisno: FormControl<string>;
}
