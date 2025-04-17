import { ApiService } from "&app/@core/services/api.service";
import { OcrDataDto } from "&app/@shares/models/ocr.model";
import { environment } from "&env/environment";
import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";

@Injectable({
  providedIn: "root",
})
export class OcrService {
  ocrDataEndpoint = "api/OcrData";

  url: string = environment.serverDiapazonUrl;
  constructor(private apiService: ApiService) {}

  postOcrData<T>(data: OcrDataDto) {
    return this.apiService
      ._post<
        OcrDataDto,
        T
      >(`${this.ocrDataEndpoint}/StartOcrProcess`, data, this.url)
      .pipe(map((responses) => responses));
  }
}
