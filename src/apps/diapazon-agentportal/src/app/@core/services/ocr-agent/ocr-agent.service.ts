import { environment } from "&env/environment";
import { Injectable } from "@angular/core";
import { ApiService } from "../api.service";
import { OcrDataDto } from "&app/@shares/models/ocr.model";
import { map } from "rxjs/operators";

@Injectable({
  providedIn: "root",
})
export class OcrAgentService {
  url: string = environment.serverDiapazonUrl;
  ocrEndpoint = "/api/OcrData";

  constructor(private apiService: ApiService) {}

  postOcrData<T>(data: OcrDataDto) {
    return this.apiService
      ._post<
        OcrDataDto,
        { ocrDatas: T }
      >(`${this.ocrEndpoint}/StartOcrProcess`, data, this.url)
      .pipe(map((responses) => responses.ocrDatas));
  }
}
