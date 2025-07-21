import { Injectable } from "@angular/core";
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
import { PermissionManagerService } from "&app/@core/services/permission-manager/permission-manager.service";
import { Role } from "&app/@shares/models/role";

@Injectable({
  providedIn: "root",
})
export class AuthService {
  AUTH_DATA = "CURRENT_USER";
  authEndpoint = "api/Auth";

  defaultUserValue: UserModule = {
    active: "",
    nameagent: "",
    nameid: "",
    typeAgent: "",
    codedp: "",
    reseauPaiement: null,
    numeroPaiement: null,
  };

  private sujectUser = new BehaviorSubject<UserModule>(this.defaultUserValue);
  user$: Observable<UserModule> = this.sujectUser.asObservable();
  isLoggedIn$: Observable<boolean>;
  isLoggedOut$: Observable<boolean>;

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
    private apiService: ApiService,
    private tokenStorageService: TokenStorageService,
    private permissionManagerService: PermissionManagerService,
    private cookieService: CookieService,
    private userService: UserService,
    private router: Router,
  ) {
    const UserInfos = this.userService.getUserInfos();

    this.isLoggedIn$ = this.user$.pipe(
      map((user) => {
        const islogin =
          user.active !== "" && user.nameid !== "" && user.nameagent !== "";
        return islogin;
      }),
    );

    this.isLoggedOut$ = this.isLoggedIn$.pipe(map((isLogin) => !isLogin));

    if (
      UserInfos.active !== "" &&
      UserInfos.nameid !== "" &&
      UserInfos.nameagent !== ""
    ) {
      this.sujectUser.next(UserInfos);
    }
  }

  async agentVerifyProfile(value: agentLoginReq) {
    return this.apiService._post<agentLoginReq, AgentActivateResp>(
      `${this.authEndpoint}/agentVerifyProfile`,
      value,
    );
  }

  async agentActivateProfile(value: agentLoginReq) {
    return this.apiService._post<agentLoginReq, AgentActivateResp>(
      `${this.authEndpoint}/agentActivateProfile`,
      value,
    );
  }

  generateOTP(value: GenerateOTPInfo) {
    return this.apiService._post<GenerateOTPInfo, AgentActivateResp>(
      `${this.authEndpoint}/generateOTP`,
      value,
    );
  }

  ValidateOTP(value: ValidateOtpReq) {
    return this.apiService
      ._post<
        ValidateOtpReq,
        ValidateOtpResp
      >(`${this.authEndpoint}/ValidateOTP`, value)
      .pipe(
        map((validateOtpResp) => validateOtpResp),
        tap((response: ValidateOtpResp) => {
          const { apiStatus, otpStatus, token } = response;

          if (apiStatus && otpStatus && !!token) {
            this.userService.decodeToken(token);
            const user = this.userService.getUserInfos();

            this.sujectUser.next(user);
            this.permissionManagerService.authAs(user.typeAgent as Role);
          }
        }),
        shareReplay(),
      );
  }

  agentLogin(value: agentLoginReq) {
    return this.apiService._post<agentLoginReq, AgentLoginResp>(
      `${this.authEndpoint}/agentLogin`,
      value,
    );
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
