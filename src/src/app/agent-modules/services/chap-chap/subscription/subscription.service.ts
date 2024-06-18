import { ApiService } from "&app/@core/services/api.service";
import {
  SubscriptionMotorcycleDto,
  SubscriptionMotorcycleResp,
} from "&app/agent-modules/models/chap-chap.model";
import { Injectable } from "@angular/core";
import { map } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class SubscriptionService {
  constructor(private apiService: ApiService) {}

  postChapChapSubscription(data: SubscriptionMotorcycleDto) {
    return this.apiService
      ._post<
        SubscriptionMotorcycleDto,
        SubscriptionMotorcycleResp
      >("api/Subscription", data)
      .pipe(map((responses) => responses));
  }
}
