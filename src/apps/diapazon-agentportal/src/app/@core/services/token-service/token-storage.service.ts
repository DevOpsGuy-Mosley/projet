import { Injectable } from "@angular/core";
import { LocalStorageService } from "../localStorageService/local-storage.service";

import { UserModule } from "&app/@shares";
import { BehaviorSubject } from "rxjs";
import { UserService } from "../user-service";
@Injectable()
export class TokenStorageService {
  private accessTokenKey = "accessToken";
  private refreshTokenKey = "refreshToken";

  suject = new BehaviorSubject<UserModule>({
    active: "",
    nameagent: "",
    nameid: "",
    typeAgent: "",
    codedp: "",
    reseauPaiement: null,
    numeroPaiement: null,
  });

  userInfos = this.suject.asObservable();

  constructor(
    private localStorageService: LocalStorageService,
    private userService: UserService,
  ) {}

  getAccessToken(): string {
    return this.localStorageService.getLocalStorage(
      this.accessTokenKey,
    ) as string;
  }

  saveAccessToken(token: string) {
    this.localStorageService.setLocalStorage(this.accessTokenKey, token);
    this.userService.decodeToken(token);
  }

  getRefreshToken(): string {
    return this.localStorageService.getLocalStorage(
      this.refreshTokenKey,
    ) as string;
  }

  saveRefreshToken(token: string) {
    this.localStorageService.setLocalStorage(this.refreshTokenKey, token);
  }

  saveTokens(accessToken: string, refreshToken: string) {
    this.saveAccessToken(accessToken);
    this.saveRefreshToken(refreshToken);
  }

  removeTokens() {
    localStorage.removeItem("AUTH");
    this.localStorageService.removeLocalStorage("CURRENT_USER");
    this.localStorageService.removeLocalStorage("Role");

    this.localStorageService.removeLocalStorage(this.accessTokenKey);
    this.localStorageService.removeLocalStorage(this.accessTokenKey);
  }
}
