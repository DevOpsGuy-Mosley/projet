import { ApiService } from "&app/@core/services/api.service";
import {
  CotationMotorcycleDto,
  CotationMotorcycleResp,
} from "&app/agent-modules/models/chap-chap.model";
import { Injectable } from "@angular/core";
import { map } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class CotationService {
  constructor(private apiService: ApiService) {}

  postChapChapCotation(data: CotationMotorcycleDto) {
    return this.apiService
      ._post<
        CotationMotorcycleDto,
        CotationMotorcycleResp
      >("api/cotation", data)
      .pipe(map((responses) => responses));
  }
}
