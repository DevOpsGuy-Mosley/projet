import { ApiService } from "&app/@core/services/api.service";
import { Injectable } from "@angular/core";
import {
  AutoChapChapCotation401,
  AutoChapChapCotation402And403,
  AutoChapChapCotationResp,
  SaveBeforPaymentData,
} from "../../models/chap-chap-auto.modules";
import { map } from "rxjs/operators";
import { ChapChapSaveBeforPaymentResp } from "../../models/chap-chap.model";
import { EncryptedService } from "&app/@shares/services/encrypted/encrypted.service";

@Injectable({
  providedIn: "root",
})
export class ChapChapAutoService {
  endPoint = "api/ChaChap";
  constructor(
    private apiService: ApiService,
    private encryptedService: EncryptedService<SaveBeforPaymentData>,
  ) {}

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

  saveBeforePaymentChapChapMotor(saveBeforPaymentData: SaveBeforPaymentData) {
    console.log("saveBeforPaymentData ===>>", saveBeforPaymentData);
    const newSaveBeforPaymentData = {
      data: this.encryptedService.encryptData(saveBeforPaymentData),
    };
    return this.apiService
      ._post<
        { data: string },
        ChapChapSaveBeforPaymentResp
      >(`${this.endPoint}/SaveBeforePaymentChapChapMotor`, newSaveBeforPaymentData)
      .pipe(map((responses) => responses));
  }
}
