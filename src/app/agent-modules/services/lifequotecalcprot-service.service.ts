import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { AbstractControl, ValidatorFn } from "@angular/forms";
import {
  LifeQuoteProtectaresp,
  LifeQuoteProtectarespReq,
  SaveProtectaQuoteValuesReq,
} from "../models/LifeQuoteCalcProtDS";
import { Observable, catchError, map, shareReplay, throwError } from "rxjs";
import { ApiService } from "&app/@core/services/api.service";

@Injectable({
  providedIn: "root",
})
export class LifequotecalcprotServiceService {
  lifeQuoteProtectaresp: LifeQuoteProtectaresp | undefined;
  qouteEndpoint = "api/Quote";

  constructor(private apiService: ApiService) {}

  LifeQuoteCalcProt(value: LifeQuoteProtectarespReq): Observable<any> {
    return this.apiService
      ._post(`${this.qouteEndpoint}/CalcLifeQuoteProtecta`, value)
      .pipe(
        map(responses => responses),
        catchError(error => throwError(() => new Error(error))),
        shareReplay()
      );
  }

  LifeQuoteCalcProtSave(value: SaveProtectaQuoteValuesReq): Observable<any> {
    return this.apiService
      ._post(`${this.qouteEndpoint}/SaveCustomerProtectaQuotes`, value)
      .pipe(
        map(responses => responses),
        catchError(error => throwError(() => new Error(error))),
        shareReplay()
      );
  }

  setProtSubDetails(value: LifeQuoteProtectaresp) {
    this.lifeQuoteProtectaresp = value;
  }
  getProtSubDetails() {
    return this.lifeQuoteProtectaresp;
  }

  greaterThanTenLakhValidator(): ValidatorFn | null {
    return (control: AbstractControl): { [key: string]: any } => {
      let isInValid = true;

      const contbn: string = control.value;
      const contrbnvalue = contbn.replace(/\s/g, "");

      if (Number(contrbnvalue) >= 1000000 && Number(contrbnvalue) <= 7000000) {
        isInValid = false;
      } else {
        isInValid = true;
      }

      return isInValid ? { greaterthantenlakh: isInValid } : {};
    };
  }
}
