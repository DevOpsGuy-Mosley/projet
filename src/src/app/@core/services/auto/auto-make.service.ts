import { VechDetails } from "&app/agent-modules/models/InfoServiceDS";
import { Injectable } from "@angular/core";
import { ApiService } from "../api.service";
import { map, Observable, shareReplay } from "rxjs";
import { AutoMakeDto } from "&app/@shares/models/auto";
import { environment } from "&env/environment";

@Injectable({
  providedIn: "root",
})
export class AutoMakeService {
  infoServiceEndpoint = "/api/IS";
  url: string = environment.serverDiapazonUrl;
  constructor(private apiService: ApiService) {}

  autoMakeList(value: AutoMakeDto): Observable<VechDetails> {
    return this.apiService
      ._post<
        AutoMakeDto,
        VechDetails
      >(`${this.infoServiceEndpoint}/VechDetails`, value, this.url)
      .pipe(
        map((response) => response),
        shareReplay(),
      );
  }
}
