import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import {
  CheckAgencyPolicyReq,
  CheckAgencyPolicyResp,
  CheckAgencyPolicyValidateOTPReq,
  CheckAgencyPolicyValidateOTPResp,
  PaymentUpdateAgencyReq,
  PaymentUpdateAgencyResp,
} from "../models/subscriptionDS";

@Injectable({
  providedIn: "root",
})
export class SubscriptionServiceService {
  checkAgencyPolicyResp: CheckAgencyPolicyResp | undefined;
  checkAgencyPolicyValidateOTPResp:
    | CheckAgencyPolicyValidateOTPResp
    | undefined;
  paymentUpdateAgencyResp: PaymentUpdateAgencyResp | undefined;
  otpValidated = false;

  constructor(private http: HttpClient) {}

  CheckingContractPaidAgency(vlue: CheckAgencyPolicyReq) {
    const urls =
      environment.serverUrl + "api/Subscription/CheckingContractPaidAgency";
    const response = this.http.post<CheckAgencyPolicyResp>(urls, vlue);
    return response;
  }

  ContractPaidAgencyValidateOTP(vlue: CheckAgencyPolicyValidateOTPReq) {
    const urls =
      environment.serverUrl + "api/Subscription/ContractPaidAgencyValidateOTP";
    const response = this.http.post<CheckAgencyPolicyValidateOTPResp>(
      urls,
      vlue
    );
    return response;
  }

  ContractPaidAgencyPayment(vlue: PaymentUpdateAgencyReq) {
    const urls =
      environment.serverUrl + "api/Subscription/ContractPaidAgencyPayment";
    const response = this.http.post<PaymentUpdateAgencyResp>(urls, vlue);
    return response;
  }
}
