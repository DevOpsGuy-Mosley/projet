import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import {
  agentLoginReq,
  AgentActivateResp,
  GenerateOTPInfo,
  ValidateOtpReq,
  ValidateOtpResp,
  AgentLoginResp,
  RepresentativeAgentDto,
} from '../Model/authModelDS';
import { TokenStorageService } from '&app/@core/services';
import { BehaviorSubject, Observable, map, shareReplay, tap } from 'rxjs';
import { CookieService } from 'ngx-cookie-service';
import { UserModule } from '&app/@shares';
import { ApiService } from '&app/@core/services/api.service';
import { UserService } from '&app/@core/services/user-service';
import { Router } from '@angular/router';


@Injectable({
  providedIn: 'root',
})
export class AuthService {
 AUTH_DATA = "CURRENT_USER";
authEndpoint ='api/Auth'

defaultUserValue= {
  active: 'true',
  nameagent: 'patrice',
  nameid: 'kouk@gmail.com',
  typeAgent: 'dev'
}
  private sujectUser = new BehaviorSubject<UserModule>(this.defaultUserValue);
  user$: Observable<UserModule> = this.sujectUser.asObservable();
  isLoggedIn$: Observable<boolean>;
  isLoggedOut$: Observable<boolean>;


  bPaymentflag: boolean = false;


  representativeAgentDetails: RepresentativeAgentDto = {
    id: 0,
    codedp: '',
    nameagent: '',
    phone: '',
    email: '',
    typeAgent: '',
    active: false,
    nomPS: '',
    codeAgency: '',
  };

  constructor(
    private http: HttpClient,
    private apiService:ApiService,
    private tokenStorageService: TokenStorageService,
    private cookieService: CookieService,
    private userService:UserService,
    private router: Router,
  ) {

    this.isLoggedIn$ = this.user$.pipe(map((user) => {
     const  islogin = user.active !=="" && user.nameid !=="" && user.nameagent !=="" 
      return islogin
    }));

    this.isLoggedOut$ = this.isLoggedIn$.pipe(map((isLogin) => !isLogin));

    const user = this.userService.getUserInfos()
    
    if ( user.active !=="" && user.nameid !=="" && user.nameagent !=="" ) {
      this.sujectUser.next(user);
    }
  }

  async agentVerifyProfile(vlue: agentLoginReq) {
    let urls = environment.serverUrl + 'api/Auth/agentVerifyProfile';
    let response = this.http.post<AgentActivateResp>(urls, vlue);
    return response;
  }

  async agentActivateProfile(vlue: agentLoginReq) {
    let urls = environment.serverUrl + 'api/Auth/agentActivateProfile';
    let response = this.http.post<AgentActivateResp>(urls, vlue);
    return response;
  }

  async generateOTP(vlue: GenerateOTPInfo) {
    let urls = environment.serverUrl + 'api/Auth/generateOTP';
    let response = this.http.post<AgentActivateResp>(urls, vlue);
    return response;
  }

  ValidateOTP(value: ValidateOtpReq):Observable<ValidateOtpResp> {
  return this.apiService._post(`${this.authEndpoint}/ValidateOTP`, value).pipe(
      map((validateOtpResp:any) =>  validateOtpResp),
      tap((response: ValidateOtpResp) => {
        const {apiStatus ,otpStatus,token} = response

        if(apiStatus && otpStatus && !!token){
          this.userService.decodeToken(token)
         const user =  this.userService.getUserInfos()
          this.sujectUser.next(user);
        }
      }),
      shareReplay()
    );
  }

  async agentLogin(vlue: agentLoginReq) {
    let urls = environment.serverUrl + 'api/Auth/agentLogin';
    let response = this.http.post<AgentLoginResp>(urls, vlue);
    return response;
  }


  setrepresentativeAgentDetails(
    representativeAgentDetails: RepresentativeAgentDto
  ) {
    this.representativeAgentDetails = representativeAgentDetails;
  }

  getrepresentativeAgentDetails() {
    return this.representativeAgentDetails;
  }

  setGuardFlagPayment(data: boolean) {
    this.bPaymentflag = data;
  }

  get getGuardFlagPayment() {
    return this.bPaymentflag;
  }

  logout() {
    this.cookieService.delete('CURRENT_USER');
    this.sujectUser.next(this.defaultUserValue);
    this.tokenStorageService.removeTokens();
    this.router.navigate(['/Auth/Login']);
  }
}
