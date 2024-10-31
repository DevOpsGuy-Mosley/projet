import { Injectable } from "@angular/core";
import { map, switchMap, takeWhile, timer } from "rxjs";
import { ApiService } from "./api.service";
import { environment } from "&env/environment";
import {
  AutheSycapayHeader,
  SycapayPaympent,
} from "&app/@shares/models/sycapay";
import { HttpClient, HttpHeaders } from "@angular/common/http";

@Injectable({
  providedIn: "root",
})
export class SycapayPaymentsService {
  url: string = environment.sycapayUrl;

  constructor(
    private apiService: ApiService,
    private http: HttpClient,
  ) {}

  autheSycapay({
    data,
    url,
    autheSycapayHeader,
  }: {
    data: any;
    url: string;
    autheSycapayHeader: AutheSycapayHeader;
  }) {
    const headers = this.generateHeaders(autheSycapayHeader);
    return this.http
      .post(url, data, { headers: headers })
      .pipe(map((responses) => responses));
  }

  sycapayPayment(data: string) {
    return this.apiService
      ._post<string, SycapayPaympent>("checkoutpay.php", data, this.url)
      .pipe(map((responses) => responses));
  }

  getCheckPaymentStatus(data: { paymentRef: string }) {
    return timer(0, 3000).pipe(
      switchMap(() => {
        return this.apiService
          ._post("GetStatus.php", data, this.url)
          .pipe(map((responses) => responses));
      }),
      takeWhile((response: any) => response.message !== "SUCCESS PAYMENT"),
    );
  }

  private generateHeaders(autheSycapayHeader: AutheSycapayHeader): HttpHeaders {
    const { merchandid, apiKey, requestDataFormat, responseDataFomat } =
      autheSycapayHeader;

    let headers = new HttpHeaders();
    headers = headers.set("Content-Type", "application/json");
    headers = headers.set("Access-Control-Allow-Origin", "*");
    headers = headers.set("X-SYCA-MERCHANDID", merchandid);
    headers = headers.set("X-SYCA-APIKEY", apiKey);
    headers = headers.set("X-SYCA-REQUEST-DATA-FORMAT", requestDataFormat);
    headers = headers.set("X-SYCA-RESPONSE-DATA-FORMAT", responseDataFomat);
    return headers;
  }
}
