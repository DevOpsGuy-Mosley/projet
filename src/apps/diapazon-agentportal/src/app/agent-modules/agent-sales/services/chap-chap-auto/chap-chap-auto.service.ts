import { ApiService } from "&app/@core/services/api.service";
import { Injectable } from "@angular/core";
import {
  AutoChapChapCotation401,
  AutoChapChapCotation402And403,
  AutoChapChapCotationResp,
} from "../../models/chap-chap-auto.modules";
import { map } from "rxjs/operators";
import {
  ChapChapSaveBeforPaymentResp,
  SaveBeforePaymentChapChapMotorDto,
} from "../../models/chap-chap.model";

@Injectable({
  providedIn: "root",
})
export class ChapChapAutoService {
  endPoint = "api/ChaChap";
  constructor(private apiService: ApiService) {}

  autoChapChapCotation401(autoChapChapCotation: AutoChapChapCotation401) {
    return this.apiService
      ._post<
        AutoChapChapCotation401,
        AutoChapChapCotationResp
      >(`${this.endPoint}/quote-auto-401`, autoChapChapCotation)
      .pipe(map((responses) => responses));
  }

  autoChapChapCotation402And403(
    autoChapChapCotation: AutoChapChapCotation402And403,
  ) {
    return this.apiService
      ._post<
        AutoChapChapCotation402And403,
        AutoChapChapCotationResp
      >(`${this.endPoint}/quote-auto-402-403`, autoChapChapCotation)
      .pipe(map((responses) => responses));
  }

  saveBeforePaymentChapChapMotor(data: SaveBeforePaymentChapChapMotorDto) {
    return this.apiService
      ._post<
        SaveBeforePaymentChapChapMotorDto,
        ChapChapSaveBeforPaymentResp
      >(`${this.endPoint}/SaveBeforePaymentChapChapMotor`, data)
      .pipe(map((responses) => responses));
  }
}
