import { Injectable } from "@angular/core";
import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms";
import {
  LifeQuoteProtectaresp,
  LifeQuoteProtectarespReq,
  SaveLifeQuoteValuesResp,
  SaveProtectaQuoteValuesReq,
} from "../models/LifeQuoteCalcProtDS";
import { map, shareReplay } from "rxjs";
import { ApiService } from "&app/@core/services/api.service";

@Injectable({
  providedIn: "root",
})
export class LifequotecalcprotServiceService {
  lifeQuoteProtectaresp: LifeQuoteProtectaresp | undefined;
  qouteEndpoint = "api/Quote";

  constructor(private apiService: ApiService) {}

  LifeQuoteCalcProt(value: LifeQuoteProtectarespReq) {
    return this.apiService
      ._post<LifeQuoteProtectarespReq, LifeQuoteProtectaresp>(
        `${this.qouteEndpoint}/CalcLifeQuoteProtecta`,
        value
      )
      .pipe(
        map((responses) => responses),
        shareReplay()
      );
  }

  LifeQuoteCalcProtSave(value: SaveProtectaQuoteValuesReq) {
    return this.apiService
      ._post<SaveProtectaQuoteValuesReq, SaveLifeQuoteValuesResp>(
        `${this.qouteEndpoint}/SaveCustomerProtectaQuotes`,
        value
      )
      .pipe(
        map((responses) => responses),
        shareReplay()
      );
  }

  setProtSubDetails(value: LifeQuoteProtectaresp) {
    this.lifeQuoteProtectaresp = value;
  }
  getProtSubDetails() {
    return this.lifeQuoteProtectaresp;
  }

  greaterThanTenLakhValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const contbn: string = control.value;
      const contrbnvalue = contbn.replace(/\s/g, "");

      const isInValid =
        Number(contrbnvalue) < 1000000 || Number(contrbnvalue) > 7000000;

      return isInValid ? { greaterthantenlakh: true } : null;
    };
  }
}
