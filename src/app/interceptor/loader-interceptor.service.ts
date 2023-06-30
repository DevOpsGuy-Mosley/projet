import { HttpEvent, HttpHandler, HttpHeaders, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';
import { BasicLoaderService } from './basic-loader.service';
import * as crypto from "crypto-js";
@Injectable({
  providedIn: 'root'
})
export class LoaderInterceptorService implements HttpInterceptor {
  // idtoken:string
  // accesstoken:string

  constructor(public loaderSrvice:BasicLoaderService) {
  }

  // intercept1(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

  //   this.loaderSrvice.isLoading.next(true);
  //   this.loaderSrvice.isHeadnavVisible.next(false);
  //   var  authReq = req.clone({
  //     setHeaders:{ "Agent": sessionStorage.getItem('agentdetails') || '',
    
  //     }
  //   });
  //   return next.handle(authReq).pipe(
  //     finalize(
  //       ()=>{
  //         this.loaderSrvice.isLoading.next(false);
  //         this.loaderSrvice.isHeadnavVisible.next(true);
  //       }
  //     )
  //   )
  // }




// use for Payload encryption

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

    this.loaderSrvice.isLoading.next(true);
    this.loaderSrvice.isHeadnavVisible.next(false);

    const myArray = req.url.split("/");
    if(myArray[3]=="api")
    {
      var  authReq = req.clone({
        headers: new HttpHeaders({
          'Content-Type':  'application/json',
          'Agent':  sessionStorage.getItem('agentdetails') || ''
        }),
       // body:this.encrypt(JSON.stringify(req.body),"12345"),
      });
      return next.handle(authReq).pipe(
        finalize(
          ()=>{
            this.loaderSrvice.isLoading.next(false);
            this.loaderSrvice.isHeadnavVisible.next(true);
          }))
    }
    else{
      return next.handle(req).pipe(
        finalize(
          ()=>{
            this.loaderSrvice.isLoading.next(false);
            this.loaderSrvice.isHeadnavVisible.next(true);
          }))
    }
  }

 
  encrypt (msg:string, pass:string):string {
    // random salt for derivation
    var keySize = 256;
    var salt = CryptoJS.lib.WordArray.random(16);
    // well known algorithm to generate key
    var key = CryptoJS.PBKDF2(pass, salt, {
        keySize: keySize/32,
        iterations: 100
      });
    // random IV
    var iv = CryptoJS.lib.WordArray.random(128/8);
    // specify everything explicitly
    var encrypted = CryptoJS.AES.encrypt(msg, key, {
      iv: iv,
      padding: CryptoJS.pad.Pkcs7,
      mode: CryptoJS.mode.CBC
    });
    // combine everything together in base64 string
    var result = CryptoJS.enc.Base64.stringify(salt.concat(iv).concat(encrypted.ciphertext));
    return result;
  }














}
