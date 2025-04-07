import { ApiService } from "&app/@core/services/api.service";
import { DefaultQuotesAzVoyageCalcQuoteResp } from "&app/@shares/constants/defaultQuotesAzVoyageCalcQuoteResp";
import { ViewLifeQuotesReq } from "&app/agent-modules/models";
import {
  QuotesAzVoyageCalcQuoteDTO,
  QuotesAzVoyageCalcQuoteResp,
  ViewVoyageQuoteResp,
  VoyageSaveQuoteDTO,
} from "&app/agent-modules/models/azVoyage.module";
import { Injectable } from "@angular/core";
import { BehaviorSubject, catchError, map, Observable, tap } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class AzVoyageService {
  quoteEndpoint = "api/Quote";
  subscriptionEndpoint = " api/Subscription";

  quotesVoyageCalcQuoteResSuject =
    new BehaviorSubject<QuotesAzVoyageCalcQuoteResp>(
      DefaultQuotesAzVoyageCalcQuoteResp,
    );
  quotesVoyageCalcQuoteRes$: Observable<QuotesAzVoyageCalcQuoteResp> =
    this.quotesVoyageCalcQuoteResSuject.asObservable();

  constructor(private apiService: ApiService) {}

  postQuotesVoyageCalcQuote(values: QuotesAzVoyageCalcQuoteDTO) {
    return this.apiService
      ._post<
        QuotesAzVoyageCalcQuoteDTO,
        QuotesAzVoyageCalcQuoteResp
      >(`${this.quoteEndpoint}/VoyageCalcQuote`, values)
      .pipe(
        map((responses: QuotesAzVoyageCalcQuoteResp) => responses),
        tap((CalcQuoteRes) =>
          this.quotesVoyageCalcQuoteResSuject.next(CalcQuoteRes),
        ),
        catchError((error) => error),
      );
  }

  getQuotesVoyageCalcQuoteRes(): Observable<QuotesAzVoyageCalcQuoteResp> {
    return this.quotesVoyageCalcQuoteRes$.pipe(
      map((CalcQuoteRes) => CalcQuoteRes),
    );
  }

  postVoyageSaveQuote(values: VoyageSaveQuoteDTO) {
    return this.apiService
      ._post<
        VoyageSaveQuoteDTO,
        QuotesAzVoyageCalcQuoteResp
      >(`${this.quoteEndpoint}/VoyageSaveQuote `, values)
      .pipe(map((responses: QuotesAzVoyageCalcQuoteResp) => responses));
  }

  viewVoyageQuote(values: ViewLifeQuotesReq) {
    return this.apiService
      ._post<
        ViewLifeQuotesReq,
        ViewVoyageQuoteResp
      >(`${this.quoteEndpoint}/ViewVoyageQuote`, values)
      .pipe(
        map((responses) => ({
          apistatus: responses.apistatus,
          saveQuoteReqObj: responses.saveQuoteReqObj,
        })),
      );
  }
}
