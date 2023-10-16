import {
  HttpInterceptor,
  HttpHandler,
  HttpRequest,
  HttpEvent,
  HttpErrorResponse,
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { EMPTY, Observable, catchError, finalize, throwError } from 'rxjs';
import { BasicLoaderService } from '&app/interceptor/basic-loader.service';
import * as crypto from 'crypto-js';
import { AuthService } from '&app/Service/auth.service';
import { Router } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';

@Injectable({
  providedIn: 'root',
})
export class UniversalApiInterceptorService implements HttpInterceptor {
  constructor(
    public loaderSrvice: BasicLoaderService,
    private authService:AuthService,
    private router:Router,
    private cookieService:CookieService
  ) {}

  intercept(
    req: HttpRequest<unknown>,
    next: HttpHandler
  ): Observable<HttpEvent<unknown>> {
    this.loaderSrvice.isLoading.next(true);
    this.loaderSrvice.isHeadnavVisible.next(false);

     const hasAuth = localStorage.getItem("AUTH")
     const token = this.cookieService.get('CURRENT_USER')
 
    if (hasAuth==="IS_AUTHENTICATED" && !!token) {
      req = req.clone({
        setHeaders: {
          'Content-Type': 'application/json',
        },
      });
      return next.handle(req)
      .pipe((s) => this.handleErrors(s, req.url))
    }else{
        return next.handle(req).pipe(
        finalize(
          ()=>{
            this.loaderSrvice.isLoading.next(false);
            this.loaderSrvice.isHeadnavVisible.next(true);
          }))
    }
  }

  private handleErrors(
    source: Observable<HttpEvent<unknown>>,
    urlPath: string
  ): Observable<HttpEvent<unknown>> {
    return source.pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 401 && !urlPath.includes('/Auth/*')) {
          return this.handle401();
        }
        return throwError(() => error);
      }),
      finalize(() => {
        this.loaderSrvice.isLoading.next(false);
        this.loaderSrvice.isHeadnavVisible.next(true);
      }),
    );
  }

  private handle401(): Observable<HttpEvent<unknown>> {
   this.authService.logout()
   this.router.navigate(['Auth/Login'])
    return EMPTY;
  }

  encrypt(msg: string, pass: string): string {
    // random salt for derivation
    var keySize = 256;
    var salt = CryptoJS.lib.WordArray.random(16);
    // well known algorithm to generate key
    var key = CryptoJS.PBKDF2(pass, salt, {
      keySize: keySize / 32,
      iterations: 100,
    });
    // random IV
    var iv = CryptoJS.lib.WordArray.random(128 / 8);
    // specify everything explicitly
    var encrypted = CryptoJS.AES.encrypt(msg, key, {
      iv: iv,
      padding: CryptoJS.pad.Pkcs7,
      mode: CryptoJS.mode.CBC,
    });
    // combine everything together in base64 string
    var result = CryptoJS.enc.Base64.stringify(
      salt.concat(iv).concat(encrypted.ciphertext)
    );
    return result;
  }
}
