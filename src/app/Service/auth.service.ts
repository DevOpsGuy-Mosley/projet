import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import {
  agentLoginReq,
  AgentActivateResp,
  GenerateOTPInfo,
  ValidateOtpReq,
  ValidateOtpResp,
  AgentLoginResp,
  RepresentativeAgentDto,
} from "../Model/authModelDS";
import { TokenStorageService } from "&app/@core/services";
import { BehaviorSubject, Observable, map, shareReplay, tap } from "rxjs";
import { CookieService } from "ngx-cookie-service";
import { UserModule } from "&app/@shares";
import { ApiService } from "&app/@core/services/api.service";
import { UserService } from "&app/@core/services/user-service";
import { Router } from "@angular/router";

@Injectable({
  providedIn: "root",
})
export class AuthService {
  AUTH_DATA = "CURRENT_USER";
  authEndpoint = "api/Auth";

  defaultUserValue = {
    active: "",
    nameagent: "",
    nameid: "",
    typeAgent: "",
    codedp: "",
  };
  private sujectUser = new BehaviorSubject<UserModule>(this.defaultUserValue);
  private sujectIsLoggedIn = new BehaviorSubject<boolean>(false);
  private sujectIsLoggedOut = new BehaviorSubject<boolean>(false);

  user$: Observable<UserModule> = this.sujectUser.asObservable();
  isLoggedIn$: Observable<boolean> = this.sujectIsLoggedIn.asObservable();
  isLoggedOut$: Observable<boolean> = this.sujectIsLoggedOut.asObservable();

  bPaymentflag = false;

  representativeAgentDetails: RepresentativeAgentDto = {
    id: 0,
    codedp: "",
    nameagent: "",
    phone: "",
    email: "",
    typeAgent: "",
    active: false,
    nomPS: "",
    codeAgency: "",
  };

  constructor(
    private http: HttpClient,
    private apiService: ApiService,
    private tokenStorageService: TokenStorageService,
    private cookieService: CookieService,
    private userService: UserService,
    private router: Router,
  ) {
    this.user$.pipe(
      map((user) => {
        const islogin =
          user.active !== "" && user.nameid !== "" && user.nameagent !== "";
        this.sujectIsLoggedIn.next(islogin);
      }),
    );

    this.isLoggedIn$.pipe(
      map((isLogin) => {
        this.sujectIsLoggedOut.next(!isLogin);
      }),
    );

    const user = this.userService.getUserInfos();

    if (user.active !== "" && user.nameid !== "" && user.nameagent !== "") {
      this.sujectUser.next(user);
    }
  }

  async agentVerifyProfile(vlue: agentLoginReq) {
    const urls = environment.serverUrl + "api/Auth/agentVerifyProfile";
    const response = this.http.post<AgentActivateResp>(urls, vlue);
    return response;
  }

  async agentActivateProfile(vlue: agentLoginReq) {
    const urls = environment.serverUrl + "api/Auth/agentActivateProfile";
    const response = this.http.post<AgentActivateResp>(urls, vlue);
    return response;
  }

  async generateOTP(vlue: GenerateOTPInfo) {
    const urls = environment.serverUrl + "api/Auth/generateOTP";
    const response = this.http.post<AgentActivateResp>(urls, vlue);
    return response;
  }

  ValidateOTP(value: ValidateOtpReq) {
    return this.apiService
      ._post<ValidateOtpReq, ValidateOtpResp>(
        `${this.authEndpoint}/ValidateOTP`,
        value,
      )
      .pipe(
        map((validateOtpResp) => validateOtpResp),
        tap((response: ValidateOtpResp) => {
          const { apiStatus, otpStatus, token } = response;

          if (apiStatus && otpStatus && !!token) {
            this.userService.decodeToken(token);
            const user = this.userService.getUserInfos();
            this.sujectUser.next(user);
          }
        }),
        shareReplay(),
      );
  }

  async agentLogin(vlue: agentLoginReq) {
    const urls = environment.serverUrl + "api/Auth/agentLogin";
    const response = this.http.post<AgentLoginResp>(urls, vlue);
    return response;
  }

  setrepresentativeAgentDetails(
    representativeAgentDetails: RepresentativeAgentDto,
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
    this.cookieService.delete("CURRENT_USER");
    this.sujectUser.next(this.defaultUserValue);
    this.tokenStorageService.removeTokens();
    this.router.navigate(["/Auth/Login"]);
  }
}
