import { ApiService } from "&app/@core/services/api.service";
import { DefaultQuotesAzVoyageCalcQuoteResp } from "&app/@shares/constants/defaultQuotesAzVoyageCalcQuoteResp";
import { QuotesAzVoyageCalcQuoteResp } from "&app/agent-modules/models/azVoyage.module";
import {
  QuotesMoloMoloCalcQuoteDTO,
  QuotesMoloMoloCalculateQuote,
} from "&app/agent-modules/models/molo-molo.module";
import { Injectable } from "@angular/core";
import { BehaviorSubject, catchError, map, Observable } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class MoloMoloService {
  quoteEndpoint = "api/Quote";
  subscriptionEndpoint = "api/Subscription";

  quotesCalcQuoteResSuject = new BehaviorSubject<QuotesAzVoyageCalcQuoteResp>(
    DefaultQuotesAzVoyageCalcQuoteResp,
  );

  quotesVoyageCalcQuoteRes$: Observable<QuotesAzVoyageCalcQuoteResp> =
    this.quotesCalcQuoteResSuject.asObservable();

  constructor(private apiService: ApiService) {}

  postQuotesCalcQuote(values: QuotesMoloMoloCalcQuoteDTO) {
    return this.apiService
      ._post<
        QuotesMoloMoloCalcQuoteDTO,
        QuotesMoloMoloCalculateQuote
      >(`${this.quoteEndpoint}/molo-molo/cal-quote`, values)
      .pipe(
        map((responses: QuotesMoloMoloCalculateQuote) => responses),
        catchError((error) => error),
      );
  }

  postQuotesSaveQuote(values: QuotesMoloMoloCalcQuoteDTO) {
    return this.apiService
      ._post<
        QuotesMoloMoloCalcQuoteDTO,
        QuotesMoloMoloCalculateQuote
      >(`${this.quoteEndpoint}/molo-molo/save-quote`, values)
      .pipe(
        map((responses: QuotesMoloMoloCalculateQuote) => responses),
        catchError((error) => error),
      );
  }
}
