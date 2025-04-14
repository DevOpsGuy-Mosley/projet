import { ApiService } from "&app/@core/services/api.service";
import { NewAutoQuotationResp } from "&app/agent-modules/models";
import { Injectable } from "@angular/core";
import { map } from "rxjs";
import {
  SaveQuoteDTO,
  SGCIAutoCalculateQuote,
} from "../../modules/auto.modules";
import { environment } from "&env/environment";
import { KEYENCRYPT } from "&app/@shares/constants";
import { EncryptionService } from "&app/@core/services/encryption/encryption.service";

@Injectable({
  providedIn: "root",
})
export class AutoService {
  endPoint = "api/partner-sgci/auto";
  url: string = environment.serverDiapazonUrl;
  constructor(
    private apiService: ApiService,
    private encryptionService: EncryptionService,
  ) {}

  postSGCIAutoQuoteCalc(data: SGCIAutoCalculateQuote) {
    return this.apiService
      ._post<
        SGCIAutoCalculateQuote,
        NewAutoQuotationResp
      >(`${this.endPoint}/cal-quote`, data, this.url)
      .pipe(map((responses) => responses));
  }

  postSGCIAutoQuoteSave(data: SaveQuoteDTO) {
    const SGCIAutoQuoteSaveEncrypted = this.encryptData(data);
    return this.apiService
      ._post<
        { data: string },
        NewAutoQuotationResp
      >(`${this.endPoint}/save-quote`, { data: SGCIAutoQuoteSaveEncrypted }, this.url)
      .pipe(map((responses) => responses));
  }

  encryptData(secapayData: any) {
    const secapayDataToJson = JSON.stringify(secapayData);
    const encryptedString = this.encryptionService.encryptString(
      secapayDataToJson,
      KEYENCRYPT,
    );

    return encryptedString;
  }
}
