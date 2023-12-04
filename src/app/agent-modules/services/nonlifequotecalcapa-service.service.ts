import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { AbstractControl, ValidatorFn } from "@angular/forms";
import { environment } from "src/environments/environment";
import {
  ApaQuoteCalcReq,
  ApaQuoteCalcResp,
  SaveApaQuoteCalcValuesReq,
  SaveApaQuoteCalcValuesResp,
} from "../models/NonLifeQuoteDs";
import { ApiService } from "&app/@core/services/api.service";
import { Observable, catchError, map, throwError } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class NonlifequotecalcapaServiceService {
  quoteEndpoint = "api/Quote";
  apaQuoteCalcResp: ApaQuoteCalcResp;

  savequote: SaveApaQuoteCalcValuesReq;

  constructor(
    private http: HttpClient,
    private apiService: ApiService
  ) {}

  subscribeQuoteCalcApa(apaQuoteValue: ApaQuoteCalcReq): Observable<any> {
    return this.apiService
      ._post(`${this.quoteEndpoint}/CalcApaQuote`, apaQuoteValue)
      .pipe(
        map(responses => responses),
        catchError(error => throwError(() => new Error(error)))
      );
  }

  NonLifeQuoteCalcApaSave(vlue: SaveApaQuoteCalcValuesReq) {
    const urls = environment.serverUrl + "api/Quote/SaveCustomerAPAQuotes";
    const response = this.http.post<SaveApaQuoteCalcValuesResp>(urls, vlue);
    return response;
  }
  setAPASubDetails(value: ApaQuoteCalcResp) {
    this.apaQuoteCalcResp = value;
  }
  getAPASubDetails() {
    return this.apaQuoteCalcResp;
  }

  setSaveQuote(data: SaveApaQuoteCalcValuesReq) {
    this.savequote = data;
  }

  getSaveQuote() {
    return this.savequote;
  }

  tenLakhFiveCroreValidator(): ValidatorFn | null {
    return (control: AbstractControl): { [key: string]: any } => {
      let isInValid = true;

      const amount: string = control?.value;
      const amountvalue = amount?.replace(/\s/g, "");

      if (Number(amountvalue) >= 1000000 && Number(amountvalue) <= 50000000) {
        isInValid = false;
      } else {
        isInValid = true;
      }

      return isInValid ? { greaterthantenlakh: isInValid } : {};
    };
  }

  oneLakhTenLkahValidator(): ValidatorFn | null {
    return (control: AbstractControl): { [key: string]: any } => {
      let isInValid = true;

      const amount2: string = control?.value;
      const amountvalue2 = amount2?.replace(/\s/g, "");

      if (Number(amountvalue2) >= 100000 && Number(amountvalue2) <= 1000000) {
        isInValid = false;
      } else {
        isInValid = true;
      }

      return isInValid ? { greaterthanonelakh: isInValid } : {};
    };
  }
}
