import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import {
  ClaimDetailsRep,
  ClaimsListParam,
  FaqDetailsRep,
  FaqListParam,
  GetVechDetailsParam,
  QueriesDetails,
  QueriesDetailsRep,
  QueriesListParam,
  SubmitAPAClaimInfo,
  SubmitAutoClaimInfo,
  SubmitClaimInfo,
  SubmitClaimInfoResp,
  VechDetails,
} from "../models/InfoServiceDS";
import { ApiService } from "&app/@core/services/api.service";
import { BehaviorSubject, Observable, map, shareReplay, tap } from "rxjs";
import { formatToStandartDate } from "&app/@core/utils/format-date";
import { DatePipe } from "@angular/common";

@Injectable({
  providedIn: "root",
})
export class InfoserviceServiceService {
  queriesDetailsSuject = new BehaviorSubject<QueriesDetailsRep>(null);
  queriesDetails$: Observable<QueriesDetailsRep> =
    this.queriesDetailsSuject.asObservable();

  infoServiceEndpoint = "api/InfoService";

  constructor(
    private http: HttpClient,
    private apiService: ApiService,
    private datepipe: DatePipe,
  ) {}

  LifeClaimSubmit(vlue: SubmitClaimInfo) {
    const urls = environment.serverUrl + "api/InfoService/SubmitClaimRequest";
    const response = this.http.post<SubmitClaimInfoResp>(urls, vlue);
    return response;
  }

  ApaClaimSubmit(vlue: SubmitAPAClaimInfo) {
    const urls =
      environment.serverUrl + "api/InfoService/SubmitClaimAPARequest";
    const response = this.http.post<SubmitClaimInfoResp>(urls, vlue);
    return response;
  }

  AutoClaimSubmit(vlue: SubmitAutoClaimInfo) {
    const urls =
      environment.serverUrl + "api/InfoService/SubmitAutoClaimRequest";
    const response = this.http.post<SubmitClaimInfoResp>(urls, vlue);
    return response;
  }

  GetFaqInfo(vlue: FaqListParam) {
    const urls = environment.serverUrl + "api/InfoService/GetFaqList";
    const response = this.http.post<FaqDetailsRep>(urls, vlue);
    return response;
  }

  QueriesList(value: QueriesListParam) {
    return this.apiService
      ._post<
        QueriesListParam,
        QueriesDetailsRep
      >(`${this.infoServiceEndpoint}/GetQueriesList `, value)
      .pipe(
        map((responses) => {
          responses.queriesDetailsList.map((value) => {
            return (value.requestDate = formatToStandartDate(
              value.requestDate,
              this.datepipe,
            ) as string);
          });

          responses.queriesDetailsList.sort(
            (a, b) => Number(b.requestID) - Number(a.requestID),
          );

          return responses;
        }),
        tap((queriesList) => this.queriesDetailsSuject.next(queriesList)),
      );
  }

  getQueriesListByStore(): Observable<QueriesDetailsRep> {
    return this.queriesDetails$.pipe(map((queriesDetails) => queriesDetails));
  }

  ClaimsList(vlue: ClaimsListParam) {
    const urls = environment.serverUrl + "api/InfoService/GetClaimsList";
    const response = this.http.post<ClaimDetailsRep>(urls, vlue);
    return response;
  }

  VehicleList(value: GetVechDetailsParam): Observable<VechDetails> {
    return this.apiService
      ._post<
        GetVechDetailsParam,
        VechDetails
      >(`${this.infoServiceEndpoint}/VechDetails`, value)
      .pipe(
        map((response) => response),
        shareReplay(),
      );
  }

  faqItems = "";
  faqName = "";
  contribution = "";
  nocontribution = 0;
  amount = "";

  fn_gSetFaqItems(data: string) {
    this.faqItems = data;
  }
  fn_gGetFaqItems() {
    return this.faqItems;
  }
  fn_gSetFaqName(data: string) {
    this.faqName = data;
  }
  fn_gGetFaqName() {
    return this.faqName;
  }

  fn_gSetContribution(data: string) {
    this.contribution = data;
  }
  fn_gGetContribution() {
    return this.contribution;
  }

  fn_gSetNoContribution(data: number) {
    this.nocontribution = data;
  }
  fn_gGetNoContribution() {
    return this.nocontribution;
  }

  fn_gSetConfirmAmount(data: string) {
    this.amount = data;
  }
  fn_gGetConfirmAmount() {
    return this.amount;
  }
}
