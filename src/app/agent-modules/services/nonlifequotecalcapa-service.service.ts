import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms";
import { environment } from "src/environments/environment";
import {
  ApaQuoteCalcReq,
  ApaQuoteCalcResp,
  SaveApaQuoteCalcValuesReq,
  SaveApaQuoteCalcValuesResp,
} from "../models/NonLifeQuoteDs";
import { ApiService } from "&app/@core/services/api.service";
import { map } from "rxjs";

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

  subscribeQuoteCalcApa(apaQuoteValue: ApaQuoteCalcReq) {
    return this.apiService
      ._post<ApaQuoteCalcReq, ApaQuoteCalcResp>(
        `${this.quoteEndpoint}/CalcApaQuote`,
        apaQuoteValue
      )
      .pipe(map((responses) => responses));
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

  tenLakhFiveCroreValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const amount: string = control?.value;
      const amountValue = amount?.replace(/\s/g, "");

      const isInValid =
        Number(amountValue) < 1000000 || Number(amountValue) > 50000000;

      return isInValid ? { greaterthantenlakh: true } : null;
    };
  }

  oneLakhTenLkahValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const amount: string = control?.value;
      const amountValue = amount?.replace(/\s/g, "");

      const isInValid =
        Number(amountValue) < 100000 || Number(amountValue) > 1000000;

      return isInValid ? { greaterthanonelakh: true } : null;
    };
  }
}
