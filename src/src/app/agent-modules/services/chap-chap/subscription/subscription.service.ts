import { ApiService } from "&app/@core/services/api.service";
import {
  ChapChapSaveBeforPaymentDto,
  ChapChapSaveBeforPaymentResp,
} from "&app/agent-modules/models/chap-chap.model";
import { Injectable } from "@angular/core";
import { map } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class SubscriptionService {
  endPoint = "api/Subscription";
  constructor(private apiService: ApiService) {}

  postSaveBeforePaymentChapChapMotor(data: ChapChapSaveBeforPaymentDto) {
    return this.apiService
      ._post<ChapChapSaveBeforPaymentDto, ChapChapSaveBeforPaymentResp>(
        `${this.endPoint}/SaveBeforePaymentChapChapMotor`,
        data,
      )
      .pipe(map((responses) => responses));
  }
}
