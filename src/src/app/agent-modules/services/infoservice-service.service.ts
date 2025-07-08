import { Injectable } from "@angular/core";
import {
  ClaimDetailsRep,
  ClaimsListParam,
  FaqDetailsRep,
  FaqListParam,
  GetVechDetailsParam,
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
  private queriesDetailsSubject = new BehaviorSubject<QueriesDetailsRep>(null);
  public queriesDetails$: Observable<QueriesDetailsRep> =
    this.queriesDetailsSubject.asObservable();

  private readonly infoServiceEndpoint = "api/InfoService";

  // FAQ and contribution state
  private faqState = {
    items: "",
    name: "",
    contribution: "",
    noContribution: 0,
    amount: "",
  };

  constructor(
    private apiService: ApiService,
    private datepipe: DatePipe,
  ) {}

  lifeClaimSubmit(value: SubmitClaimInfo): Observable<SubmitClaimInfoResp> {
    return this.apiService._post<SubmitClaimInfo, SubmitClaimInfoResp>(
      `${this.infoServiceEndpoint}/SubmitClaimRequest`,
      value,
    );
  }

  apaClaimSubmit(value: SubmitAPAClaimInfo): Observable<SubmitClaimInfoResp> {
    return this.apiService._post<SubmitAPAClaimInfo, SubmitClaimInfoResp>(
      `${this.infoServiceEndpoint}/SubmitClaimAPARequest`,
      value,
    );
  }

  autoClaimSubmit(value: SubmitAutoClaimInfo): Observable<SubmitClaimInfoResp> {
    return this.apiService._post<SubmitAutoClaimInfo, SubmitClaimInfoResp>(
      `${this.infoServiceEndpoint}/SubmitAutoClaimRequest`,
      value,
    );
  }

  getFaqInfo(value: FaqListParam): Observable<FaqDetailsRep> {
    return this.apiService._post<FaqListParam, FaqDetailsRep>(
      `${this.infoServiceEndpoint}/GetFaqList`,
      value,
    );
  }

  queriesList(value: QueriesListParam): Observable<QueriesDetailsRep> {
    return this.apiService
      ._post<
        QueriesListParam,
        QueriesDetailsRep
      >(`${this.infoServiceEndpoint}/GetQueriesList`, value)
      .pipe(
        map((responses) => {
          responses.queriesDetailsList.forEach((item) => {
            item.requestDate = formatToStandartDate(
              item.requestDate,
              this.datepipe,
            ) as string;
          });
          responses.queriesDetailsList.sort(
            (a, b) => Number(b.requestID) - Number(a.requestID),
          );
          return responses;
        }),
        tap((queriesList) => this.queriesDetailsSubject.next(queriesList)),
      );
  }

  getQueriesListByStore(): Observable<QueriesDetailsRep> {
    return this.queriesDetails$;
  }

  claimsList(value: ClaimsListParam): Observable<ClaimDetailsRep> {
    return this.apiService._post<ClaimsListParam, ClaimDetailsRep>(
      `${this.infoServiceEndpoint}/GetClaimsList`,
      value,
    );
  }

  vehicleList(value: GetVechDetailsParam): Observable<VechDetails> {
    return this.apiService
      ._post<
        GetVechDetailsParam,
        VechDetails
      >(`${this.infoServiceEndpoint}/VechDetails`, value)
      .pipe(shareReplay());
  }

  // FAQ/contribution state management
  setFaqItems(data: string): void {
    this.faqState.items = data;
  }
  getFaqItems(): string {
    return this.faqState.items;
  }

  setFaqName(data: string): void {
    this.faqState.name = data;
  }
  getFaqName(): string {
    return this.faqState.name;
  }

  setContribution(data: string): void {
    this.faqState.contribution = data;
  }
  getContribution(): string {
    return this.faqState.contribution;
  }

  setNoContribution(data: number): void {
    this.faqState.noContribution = data;
  }
  getNoContribution(): number {
    return this.faqState.noContribution;
  }

  setConfirmAmount(data: string): void {
    this.faqState.amount = data;
  }
  getConfirmAmount(): string {
    return this.faqState.amount;
  }
}
