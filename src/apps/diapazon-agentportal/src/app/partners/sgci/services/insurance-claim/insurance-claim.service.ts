import { ApiService } from "&app/@core/services/api.service";
import { SubmitAutoClaimInfo } from "&app/agent-modules/models/InfoServiceDS";
import { environment } from "&env/environment";
import { Injectable } from "@angular/core";
import { catchError, map, shareReplay, throwError } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class InsuranceClaimService {
  url: string = environment.serverDiapazonUrl;
  endPoint = "api/partner-sgci/auto";

  constructor(private apiService: ApiService) {}

  postClaimRequest(data: SubmitAutoClaimInfo) {
    return this.apiService
      ._post<
        SubmitAutoClaimInfo,
        string
      >(`${this.endPoint}/submit-claim-request`, data, this.url)
      .pipe(
        map((responses) => responses),
        catchError((error) => throwError(() => new Error(error))),
        shareReplay(),
      );
  }
}
