import { ApiService } from "&app/@core/services/api.service";
import {
  ChapChapSaveBeforPaymentResp,
  SaveBeforePaymentChapChapMotorDto,
} from "&app/agent-modules/agent-sales/models/chap-chap.model";
import { Injectable } from "@angular/core";
import { map } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class SubscriptionService {
  endPoint = "api/Subscription";
  constructor(private apiService: ApiService) {}

  saveBeforePaymentChapChapMotorcyle(data: SaveBeforePaymentChapChapMotorDto) {
    return this.apiService
      ._post<
        SaveBeforePaymentChapChapMotorDto,
        ChapChapSaveBeforPaymentResp
      >(`${this.endPoint}/SaveBeforePaymentChapChapMotorcyle`, data)
      .pipe(map((responses) => responses));
  }
}
