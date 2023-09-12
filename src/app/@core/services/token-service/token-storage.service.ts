import { Injectable } from '@angular/core';
import { LocalStorageService } from '../localStorageService/local-storage.service';

@Injectable()
export class TokenStorageService {

  private accessTokenKey: string ='accessToken';
  private refreshTokenKey: string ='refreshToken';

  constructor(private localStorageService: LocalStorageService) { }

  getAccessToken(): string {
    return this.localStorageService.getLocalStorage(this.accessTokenKey) as string;
  }

  saveAccessToken(token: string) {
    this.localStorageService.setLocalStorage(this.accessTokenKey, token);
  }
  

  getRefreshToken(): string {
    return this.localStorageService.getLocalStorage(this.refreshTokenKey) as string;
  }

  saveRefreshToken(token: string) {
    this.localStorageService.setLocalStorage(this.refreshTokenKey, token);
  }

  saveTokens(accessToken: string, refreshToken: string) {
    this.saveAccessToken(accessToken);
    this.saveRefreshToken(refreshToken);
  }

  removeTokens() {
    this.localStorageService.removeLocalStorage(this.accessTokenKey);
    this.localStorageService.removeLocalStorage(this.accessTokenKey);
  }
}
