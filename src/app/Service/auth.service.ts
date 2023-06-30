import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { agentLoginReq, AgentActivateResp, GenerateOTPInfo, ValidateOtpReq, ValidateOtpResp, AgentLoginResp, RepresentativeAgentDto } from '../Model/authModelDS';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  representativeAgentDetails: RepresentativeAgentDto = {
    id: 0,
    codedp: '',
    nameagent: '',
    phone: '',
    email: '',
    typeAgent: '',
    active: false,
    nomPS: '',
    codeAgency: ''
  };
  constructor(private http: HttpClient) { }



  async agentVerifyProfile(vlue: agentLoginReq) {
    let urls = environment.url + "api/Auth/agentVerifyProfile";
    let response = this.http.post<AgentActivateResp>(urls, vlue);
    return response;
  }

  async agentActivateProfile(vlue: agentLoginReq) {
    let urls = environment.url + "api/Auth/agentActivateProfile";
    let response = this.http.post<AgentActivateResp>(urls, vlue);
    return response;
  }

  async generateOTP(vlue: GenerateOTPInfo) {
    let urls = environment.url + "api/Auth/generateOTP";
    let response = this.http.post<AgentActivateResp>(urls, vlue);
    return response;
  }

  async ValidateOTP(vlue: ValidateOtpReq) {
    let urls = environment.url + "api/Auth/ValidateOTP";
    let response = this.http.post<ValidateOtpResp>(urls, vlue);
    return response;
  }

  async agentLogin(vlue: agentLoginReq) {
    let urls = environment.url + "api/Auth/agentLogin";
    let response = this.http.post<AgentLoginResp>(urls, vlue);
    return response;
  }

  setrepresentativeAgentDetails(representativeAgentDetails: RepresentativeAgentDto) {
    this.representativeAgentDetails = representativeAgentDetails;
  }

  getrepresentativeAgentDetails() {
    return this.representativeAgentDetails;
  }

  
  // get serviceGuardPayment()
  // {
  //   this.representativeAgentDetails=JSON.parse(sessionStorage.getItem('agentdetails')||'');
  //   if(this.representativeAgentDetails.paymentFlag)
  //   {
  //     console.log("guard",this.representativeAgentDetails.paymentFlag);
  //     return true;
  //   }
  //   else{
  //     console.log("guard",this.representativeAgentDetails.paymentFlag);

  //     return false;
  //   }
   
  // }

  bPaymentflag:boolean=false;
  setGuardFlagPayment(data:boolean) {
    this.bPaymentflag = data;
  }

  get getGuardFlagPayment() {
    return this.bPaymentflag;
  }
}
