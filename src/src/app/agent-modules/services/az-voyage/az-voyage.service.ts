import { ApiService } from "&app/@core/services/api.service";
import { DefaultQuotesAzVoyageCalcQuoteResp } from "&app/@shares/constants/defaultQuotesAzVoyageCalcQuoteResp";
import {
  QuotesAzVoyageCalcQuoteDTO,
  QuotesAzVoyageCalcQuoteResp,
  VoyageSaveQuoteDTO,
} from "&app/agent-modules/models/azVoyage.module";
import { Injectable } from "@angular/core";
import { BehaviorSubject, map, Observable, tap } from "rxjs";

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
}
