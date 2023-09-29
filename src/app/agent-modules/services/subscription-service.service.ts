import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { CheckAgencyPolicyReq, CheckAgencyPolicyResp, CheckAgencyPolicyValidateOTPReq, CheckAgencyPolicyValidateOTPResp, PaymentUpdateAgencyReq, PaymentUpdateAgencyResp } from '../models/subscriptionDS';

@Injectable({
  providedIn: 'root'
})
export class SubscriptionServiceService {
  checkAgencyPolicyResp:CheckAgencyPolicyResp;
  checkAgencyPolicyValidateOTPResp:CheckAgencyPolicyValidateOTPResp;
  paymentUpdateAgencyResp: PaymentUpdateAgencyResp;
  otpValidated:boolean=false;

  constructor(private http: HttpClient) { }


  CheckingContractPaidAgency(vlue: CheckAgencyPolicyReq) {

    let urls = environment.serverUrl + "api/Subscription/CheckingContractPaidAgency";
    let response = this.http.post<CheckAgencyPolicyResp>(urls, vlue);
    return response;
  }

  ContractPaidAgencyValidateOTP(vlue:CheckAgencyPolicyValidateOTPReq) {

    let urls = environment.serverUrl + "api/Subscription/ContractPaidAgencyValidateOTP";
    let response = this.http.post<CheckAgencyPolicyValidateOTPResp>(urls, vlue);
    return response;
  }

  ContractPaidAgencyPayment(vlue:PaymentUpdateAgencyReq) {

    let urls = environment.serverUrl + "api/Subscription/ContractPaidAgencyPayment";
    let response = this.http.post<PaymentUpdateAgencyResp>(urls, vlue);
    return response;
  }
}

