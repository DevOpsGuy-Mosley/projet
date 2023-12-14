import {
  HttpInterceptor,
  HttpHandler,
  HttpRequest,
  HttpEvent,
  HttpErrorResponse,
} from "@angular/common/http";
import { Injectable } from "@angular/core";
import { EMPTY, Observable, catchError, finalize, tap, throwError } from "rxjs";
import { BasicLoaderService } from "&app/interceptor/basic-loader.service";
import { AuthService } from "&app/Service/auth.service";
import { Router } from "@angular/router";
import { ToastrService } from "ngx-toastr";
import { CommonToasterService } from "&app/@core/services/toaster/common-toaster.service";

import cryptoJs from "crypto-js";
import { TranslationService } from "&app/@core/utils";

@Injectable({
  providedIn: "root",
})
export class UniversalApiInterceptorService implements HttpInterceptor {
  isAuthenticated = false;
  constructor(
    public loaderSrvice: BasicLoaderService,
    private authService: AuthService,
    private router: Router,
    private commonToasterService: CommonToasterService,
  ) {}

  intercept(
    req: HttpRequest<unknown>,
    next: HttpHandler,
  ): Observable<HttpEvent<unknown>> {
    this.loaderSrvice.isLoading.next(true);
    this.loaderSrvice.isHeadnavVisible.next(false);

    this.authService.isLoggedIn$.subscribe((isLogin: boolean) => {
      this.isAuthenticated = isLogin;
    });

    if (this.isAuthenticated) {
      req = req.clone({
        setHeaders: {
          "Content-Type": "application/json",
        },
      });
      return next.handle(req).pipe((s) => this.handleErrors(s));
    } else {
      return next.handle(req).pipe(
        finalize(() => {
          this.loaderSrvice.isLoading.next(false);
          this.loaderSrvice.isHeadnavVisible.next(true);
        }),
      );
    }
  }

  handleErrors(
    source: Observable<HttpEvent<unknown>>,
  ): Observable<HttpEvent<unknown>> {
    const statusHandlers: Record<number, (error: HttpErrorResponse) => void> = {
      400: (error) => this.handle400(error),
      401: (error) => this.handle401(error),
      403: (error) => this.handle403(error),
      404: (error) => this.handle404(error),
      422: (error) => this.handle422(error),
      500: (error) => this.handle500(error),
      504: (error) => this.handle504(error),
    };

    return source.pipe(
      tap(() => {
        this.loaderSrvice.isLoading.next(true);
        this.loaderSrvice.isHeadnavVisible.next(false);
      }),
      catchError((error: HttpErrorResponse) => {
        const handler =
          statusHandlers[error.status] ||
          (() => this.handleDefaultError(error));
        handler(error);
        return throwError(() => error);
      }),
      finalize(() => {
        this.loaderSrvice.isLoading.next(false);
        this.loaderSrvice.isHeadnavVisible.next(true);
      }),
    );
  }

  private handle400(error: HttpErrorResponse): void {
    this.commonToasterService.showToast({
      messageKey: "400_error_message",
      title: `Erreur: ${error.status}`,
      type: "warning",
    });
  }

  private handle401(error: HttpErrorResponse): void {
    this.commonToasterService.showToast({
      messageKey: "401_error_message",
      title: `Erreur: ${error.status}`,
      type: "warning",
    });
    this.authService.logout();
  }

  private handle403(error: HttpErrorResponse): void {
    this.commonToasterService.showToast({
      messageKey: "error_message",
      title: `Erreur: ${error.status}`,
      type: "warning",
    });
    this.authService.logout();
  }

  private handle404(error: HttpErrorResponse): void {
    this.commonToasterService.showToast({
      messageKey: "404_error_message",
      title: `Erreur: ${error.status}`,
      type: "warning",
    });
  }

  private handle422(error: HttpErrorResponse): void {
    this.commonToasterService.showToast({
      messageKey: "422_error_message",
      title: `Erreur: ${error.status}`,
      type: "warning",
    });
  }

  private handle500(error: HttpErrorResponse): void {
    this.commonToasterService.showToast({
      messageKey: "500_error_message",
      title: `Erreur: ${error.status}`,
      type: "warning",
    });
    this.router.navigate(["Error500Pages"]);
  }

  private handle504(error: HttpErrorResponse): void {
    this.commonToasterService.showToast({
      messageKey: "504_error_message",
      title: `Erreur: ${error.status}`,
      type: "warning",
    });
  }

  private handleDefaultError(error: HttpErrorResponse): void {
    this.commonToasterService.showToast({
      messageKey: "defaultHttpErrors",
      title: `Erreur: ${error.status}`,
      type: "warning",
    });
  }

  encrypt(msg: string, pass: string): string {
    // random salt for derivation
    const keySize = 256;
    const salt = cryptoJs.lib.WordArray.random(16);
    // well known algorithm to generate key
    const key = cryptoJs.PBKDF2(pass, salt, {
      keySize: keySize / 32,
      iterations: 100,
    });
    // random IV
    const iv = cryptoJs.lib.WordArray.random(128 / 8);
    // specify everything explicitly
    const encrypted = cryptoJs.AES.encrypt(msg, key, {
      iv: iv,
      padding: cryptoJs.pad.Pkcs7,
      mode: cryptoJs.mode.CBC,
    });
    // combine everything together in base64 string
    const result = cryptoJs.enc.Base64.stringify(
      salt.concat(iv).concat(encrypted.ciphertext),
    );
    return result;
  }
}
