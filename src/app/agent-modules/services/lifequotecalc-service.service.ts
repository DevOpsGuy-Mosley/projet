import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { ValidatorFn, AbstractControl, ValidationErrors } from "@angular/forms";
import { environment } from "src/environments/environment";
import {
  LifeQuoteCalcRequest,
  LifeQuoteCalcResponseValues,
  SaveLifeQuoteValuesReq,
  SaveLifeQuoteValuesResp,
} from "../models/LifeQuoteCalcDS";

@Injectable({
  providedIn: "root",
})
export class LifequotecalcServiceService {
  lifeQuoteCalcResponseValues: LifeQuoteCalcResponseValues | undefined;

  constructor(private http: HttpClient) {}

  LifeQuoteCalc(value: LifeQuoteCalcRequest) {
    const urls = environment.serverUrl + "api/Quote/CalcLifeQuote";
    const response = this.http.post<LifeQuoteCalcResponseValues>(urls, value);
    return response;
  }

  LifeQuoteCalcSave(vlue: SaveLifeQuoteValuesReq) {
    const urls = environment.serverUrl + "api/Quote/SaveCustomerQuotes";
    const response = this.http.post<SaveLifeQuoteValuesResp>(urls, vlue);
    return response;
  }

  setEtudesSubDetails(value: LifeQuoteCalcResponseValues) {
    this.lifeQuoteCalcResponseValues = value;
  }
  getEtudesSubDetails() {
    return this.lifeQuoteCalcResponseValues;
  }

  setSolidasSubDetails(value: LifeQuoteCalcResponseValues) {
    this.lifeQuoteCalcResponseValues = value;
  }
  getSolidasSubDetails() {
    return this.lifeQuoteCalcResponseValues;
  }

  setRetraiteSubDetails(value: LifeQuoteCalcResponseValues) {
    this.lifeQuoteCalcResponseValues = value;
  }
  getRetraiteSubDetails() {
    return this.lifeQuoteCalcResponseValues;
  }

  greaterThanValidator(minValue: number, maxValue?: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const contbn: string = control.value;
      const contrbnvalue = contbn.replace(/\s/g, "");

      const isInValid =
        Number(contrbnvalue) < minValue ||
        (maxValue !== undefined && Number(contrbnvalue) > maxValue);

      return isInValid ? { greaterthan: isInValid } : null;
    };
  }

  greaterthantenthousandValidator(): ValidatorFn {
    return this.greaterThanValidator(10000);
  }

  greaterThanTenThousandValidator(): ValidatorFn {
    return this.greaterThanValidator(10000, 15000);
  }

  greaterThanFifteenThousandValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const contbn2: string = control.value;
      const contrbnvalue2 = contbn2.replace(/\s/g, "");

      const isInValid =
        Number(contrbnvalue2) < 15000 || Number(contrbnvalue2) > 25000;

      return isInValid ? { greaterthanfifteenthousand: true } : null;
    };
  }

  greaterThanTwentyFiveThousandValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const contbn3: string = control.value;
      const contrbnvalue3 = contbn3.replace(/\s/g, "");

      const isInValid =
        Number(contrbnvalue3) < 25000 || Number(contrbnvalue3) > 35000;

      return isInValid ? { greaterthantwentyfivethousand: true } : null;
    };
  }

  greaterThanThirtyFiveThousandValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const contbn4: string = control.value;
      const contrbnvalue4 = contbn4.replace(/\s/g, "");

      const isInValid =
        Number(contrbnvalue4) < 35000 || Number(contrbnvalue4) > 50000;

      return isInValid ? { greaterthanthirtyfivethousand: true } : null;
    };
  }

  greaterThanFiftyThousandValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const contbn5: string = control.value;
      const contrbnvalue5 = contbn5.replace(/\s/g, "");

      const isInValid = Number(contrbnvalue5) < 50000;

      return isInValid ? { greaterthanfiftyfivethousand: true } : null;
    };
  }
}
