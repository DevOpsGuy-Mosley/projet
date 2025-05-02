import { ApiService } from "&app/@core/services/api.service";
import { DefaultQuotesAzVoyageCalcQuoteResp } from "&app/@shares/constants/defaultQuotesAzVoyageCalcQuoteResp";
import { QuotesAzVoyageCalcQuoteResp } from "&app/agent-modules/models/azVoyage.module";
import { QuotesMoloMoloCalcQuoteDTO } from "&app/agent-modules/models/molo-molo.module";
import { Injectable } from "@angular/core";
import { BehaviorSubject, catchError, map, Observable, tap } from "rxjs";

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
        QuotesAzVoyageCalcQuoteResp
      >(`${this.quoteEndpoint}/molo-molo-calc-quote`, values)
      .pipe(
        map((responses: QuotesAzVoyageCalcQuoteResp) => responses),
        tap((CalcQuoteRes) => this.quotesCalcQuoteResSuject.next(CalcQuoteRes)),
        catchError((error) => error),
      );
  }
}
