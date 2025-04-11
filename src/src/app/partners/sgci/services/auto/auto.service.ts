import { ApiService } from "&app/@core/services/api.service";
import { NewAutoQuotationResp } from "&app/agent-modules/models";
import { Injectable } from "@angular/core";
import { map } from "rxjs";
import {
  SaveQuoteDTO,
  SGCIAutoCalculateQuote,
} from "../../modules/auto.modules";
import { environment } from "&env/environment";

@Injectable({
  providedIn: "root",
})
export class AutoService {
  endPoint = "api/partner-sgci/auto";
  url: string = environment.serverDiapazonUrl;
  constructor(private apiService: ApiService) {}

  postSGCIAutoQuoteCalc(data: SGCIAutoCalculateQuote) {
    return this.apiService
      ._post<
        SGCIAutoCalculateQuote,
        NewAutoQuotationResp
      >(`${this.endPoint}/cal-quote`, data, this.url)
      .pipe(map((responses) => responses));
  }

  postSGCIAutoQuoteSave(data: SaveQuoteDTO) {
    return this.apiService
      ._post<
        SaveQuoteDTO,
        NewAutoQuotationResp
      >(`${this.endPoint}/save-quote`, data, this.url)
      .pipe(map((responses) => responses));
  }
}
