import { ApiService } from "&app/@core/services/api.service";
import { Injectable } from "@angular/core";
import {
  AutoChapChapCotation,
  AutoChapChapCotationResp,
} from "../../models/chap-chap-auto.modules";
import { map } from "rxjs/operators";

@Injectable({
  providedIn: "root",
})
export class ChapChapAutoService {
  endPointQuote = "api/ChaChap";
  constructor(private apiService: ApiService) {}

  autoChapChapCotation(autoChapChapCotation: AutoChapChapCotation) {
    return this.apiService
      ._post<
        AutoChapChapCotation,
        AutoChapChapCotationResp
      >(`${this.endPointQuote}/quote-auto-401`, autoChapChapCotation)
      .pipe(map((responses) => responses));
  }
}
