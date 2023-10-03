import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { agentLoginReq, AgentActivateResp, GenerateOTPInfo, ValidateOtpReq, ValidateOtpResp, AgentLoginResp, RepresentativeAgentDto } from '../Model/authModelDS';
import { TokenStorageService } from '&app/@core/services';
import { BehaviorSubject } from 'rxjs';
import { UserModels } from '&app/@shares';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  bPaymentflag:boolean=false;
  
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

  constructor(private http: HttpClient, private tokenStorageService:TokenStorageService) { }

  async agentVerifyProfile(vlue: agentLoginReq) {
    let urls = environment.serverUrl + "api/Auth/agentVerifyProfile";
    let response = this.http.post<AgentActivateResp>(urls, vlue);
    return response;
  }

  async agentActivateProfile(vlue: agentLoginReq) {
    let urls = environment.serverUrl + "api/Auth/agentActivateProfile";
    let response = this.http.post<AgentActivateResp>(urls, vlue);
    return response;
  }

  async generateOTP(vlue: GenerateOTPInfo) {
    let urls = environment.serverUrl + "api/Auth/generateOTP";
    let response = this.http.post<AgentActivateResp>(urls, vlue);
    return response;
  }

  async ValidateOTP(vlue: ValidateOtpReq) {
    let urls = environment.serverUrl + "api/Auth/ValidateOTP";
    let response = this.http.post<ValidateOtpResp>(urls, vlue);
    return response;
  }

  async agentLogin(vlue: agentLoginReq) {
    let urls = environment.serverUrl + "api/Auth/agentLogin";
    let response = this.http.post<AgentLoginResp>(urls, vlue);
    return response;
  }

  setrepresentativeAgentDetails(representativeAgentDetails: RepresentativeAgentDto) {
    this.representativeAgentDetails = representativeAgentDetails;
  }

  getrepresentativeAgentDetails() {
    return this.representativeAgentDetails;
  }


  setGuardFlagPayment(data:boolean) {
    this.bPaymentflag = data;
  }

  get getGuardFlagPayment() {
    return this.bPaymentflag;
  }

 

  logout(){
    sessionStorage.removeItem('agentdetails');
    this.tokenStorageService.removeTokens()
  }

}
