import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { ValidatorFn, AbstractControl } from "@angular/forms";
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

  LifeQuoteCalc(vlue: LifeQuoteCalcRequest) {
    const urls = environment.serverUrl + "api/Quote/CalcLifeQuote";
    const response = this.http.post<LifeQuoteCalcResponseValues>(urls, vlue);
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

  greaterthantenthousandValidator(): ValidatorFn | null {
    return (control: AbstractControl): { [key: string]: any } => {
      let isInValid = true;

      const contbn: string = control.value;
      const contrbnvalue = contbn.replace(/\s/g, "");

      if (Number(contrbnvalue) >= 10000) {
        isInValid = false;
      } else {
        isInValid = true;
      }

      return isInValid ? { greaterthantenthousand: isInValid } : {};
    };
  }

  greaterThanTenThousandValidator(): ValidatorFn | null {
    return (control: AbstractControl): { [key: string]: any } => {
      let isInValid = true;

      const contbn: string = control.value;
      const contrbnvalue = contbn.replace(/\s/g, "");

      if (Number(contrbnvalue) >= 10000 && Number(contrbnvalue) <= 15000) {
        isInValid = false;
      } else {
        isInValid = true;
      }

      return isInValid ? { greaterthantenthousand: isInValid } : {};
    };
  }

  greaterThanFifteenThousandValidator(): ValidatorFn | null {
    return (control: AbstractControl): { [key: string]: any } => {
      let isInValid = true;

      const contbn2: string = control.value;
      const contrbnvalue2 = contbn2.replace(/\s/g, "");

      if (Number(contrbnvalue2) >= 15000 && Number(contrbnvalue2) <= 25000) {
        isInValid = false;
      } else {
        isInValid = true;
      }

      return isInValid ? { greaterthanfifteenthousand: isInValid } : {};
    };
  }

  greaterThanTwentyFiveThousandValidator(): ValidatorFn | null {
    return (control: AbstractControl): { [key: string]: any } => {
      let isInValid = true;

      const contbn3: string = control.value;
      const contrbnvalue3 = contbn3.replace(/\s/g, "");

      if (Number(contrbnvalue3) >= 25000 && Number(contrbnvalue3) <= 35000) {
        isInValid = false;
      } else {
        isInValid = true;
      }

      return isInValid ? { greaterthantwentyfivethousand: isInValid } : {};
    };
  }

  greaterThanThirtyFiveThousandValidator(): ValidatorFn | null {
    return (control: AbstractControl): { [key: string]: any } => {
      let isInValid = true;

      const contbn4: string = control.value;
      const contrbnvalue4 = contbn4.replace(/\s/g, "");

      if (Number(contrbnvalue4) >= 35000 && Number(contrbnvalue4) <= 50000) {
        isInValid = false;
      } else {
        isInValid = true;
      }

      return isInValid ? { greaterthanthirtyfivethousand: isInValid } : {};
    };
  }

  greaterThanFiftyThousandValidator(): ValidatorFn | null {
    return (control: AbstractControl): { [key: string]: any } => {
      let isInValid = true;

      const contbn5: string = control.value;
      const contrbnvalue5 = contbn5.replace(/\s/g, "");

      if (Number(contrbnvalue5) >= 50000) {
        isInValid = false;
      } else {
        isInValid = true;
      }

      return isInValid ? { greaterthanfiftyfivethousand: isInValid } : {};
    };
  }
}
