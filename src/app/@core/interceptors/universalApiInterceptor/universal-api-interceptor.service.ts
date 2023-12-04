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
import * as crypto from "crypto-js";
import { AuthService } from "&app/Service/auth.service";
import { Router } from "@angular/router";
import { CookieService } from "ngx-cookie-service";
import { ToastrService } from "ngx-toastr";
import { CommonToasterService } from "&app/@core/services/toaster/common-toaster.service";

@Injectable({
  providedIn: "root",
})
export class UniversalApiInterceptorService implements HttpInterceptor {
  isAuthenticated = false;
  constructor(
    public loaderSrvice: BasicLoaderService,
    private authService: AuthService,
    private router: Router,
    private cookieService: CookieService,
    private toaster: ToastrService,
    private commonToasterService: CommonToasterService
  ) {}

  intercept(
    req: HttpRequest<unknown>,
    next: HttpHandler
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
      return next.handle(req).pipe(s => this.handleErrors(s, req.url));
    } else {
      return next.handle(req).pipe(
        finalize(() => {
          this.loaderSrvice.isLoading.next(false);
          this.loaderSrvice.isHeadnavVisible.next(true);
        })
      );
    }
  }

  private handleErrors(
    source: Observable<HttpEvent<unknown>>,
    urlPath: string
  ): Observable<HttpEvent<unknown>> {
    return source.pipe(
      tap(() => {
        this.loaderSrvice.isLoading.next(true);
        this.loaderSrvice.isHeadnavVisible.next(false);
      }),
      catchError((error: HttpErrorResponse) => {
        switch (error.status) {
          case 400:
            this.commonToasterService.showToast({
              message: "Mauvaise requête",
              title: "Erreur: 400",
              type: "warning",
            });
            break;

          case 401:
            this.commonToasterService.showToast({
              message: "Votre session a expiré ou votre token est invalide.",
              title: "Erreur: 401",
              type: "warning",
            });
            this.handle401();
            break;

          case 403:
            this.commonToasterService.showToast({
              message: "Vous n'êtes pas autorisé à accéder à cette ressource.",
              title: "Erreur: 403",
              type: "warning",
            });

            this.handle401();
            break;

          case 404:
            this.commonToasterService.showToast({
              message: "Reponse échec.",
              title: "Erreur: 404",
              type: "warning",
            });
            break;

          case 422:
            this.toaster.warning("Reponse échec");

            this.commonToasterService.showToast({
              message: "Reponse échec.",
              title: "Erreur: 422",
              type: "warning",
            });
            break;

          case 500:
            this.commonToasterService.showToast({
              message: "Erreur serveur",
              title: "Erreur: 500",
              type: "warning",
            });
            this.router.navigate(["Error500Pages"]);
            break;

          case 504:
            this.commonToasterService.showToast({
              message: "Erreur serveur",
              title: "Erreur: 500",
              type: "warning",
            });
            this.router.navigate(["Error500Pages"]);
            break;

          default:
            this.commonToasterService.showToast({
              message: "Reponse échec",
              title: "Erreur",
              type: "warning",
            });
        }
        return throwError(() => error);
      }),
      finalize(() => {
        this.loaderSrvice.isLoading.next(false);
        this.loaderSrvice.isHeadnavVisible.next(true);
      })
    );
  }

  handleMessage(message: string, type: string, title: string) {
    const toastData = {
      message,
      title,
      type,
    };
    return toastData;
  }

  private handle401(): Observable<HttpEvent<unknown>> {
    this.authService.logout();
    return EMPTY;
  }

  encrypt(msg: string, pass: string): string {
    // random salt for derivation
    const keySize = 256;
    const salt = CryptoJS.lib.WordArray.random(16);
    // well known algorithm to generate key
    const key = CryptoJS.PBKDF2(pass, salt, {
      keySize: keySize / 32,
      iterations: 100,
    });
    // random IV
    const iv = CryptoJS.lib.WordArray.random(128 / 8);
    // specify everything explicitly
    const encrypted = CryptoJS.AES.encrypt(msg, key, {
      iv: iv,
      padding: CryptoJS.pad.Pkcs7,
      mode: CryptoJS.mode.CBC,
    });
    // combine everything together in base64 string
    const result = CryptoJS.enc.Base64.stringify(
      salt.concat(iv).concat(encrypted.ciphertext)
    );
    return result;
  }
}
