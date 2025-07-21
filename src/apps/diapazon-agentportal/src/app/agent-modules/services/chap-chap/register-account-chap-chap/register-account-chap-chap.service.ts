import { ApiService } from "&app/@core/services/api.service";
import {
  RegisterAccountChapChapDto,
  RegisterAccountChapChapResp,
} from "&app/agent-modules/agent-sales/models/chap-chap.model";
import { Injectable } from "@angular/core";
import { map } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class RegisterAccountChapChapService {
  constructor(private apiService: ApiService) {}

  postRegisterAccount(data: RegisterAccountChapChapDto) {
    return this.apiService
      ._post<
        RegisterAccountChapChapDto,
        RegisterAccountChapChapResp
      >("api/Subscription", data)
      .pipe(map((responses) => responses));
  }
}
