import { ApiService } from "&app/@core/services/api.service";
import { DefaultQuotesAzVoyageCalcQuoteResp } from "&app/@shares/constants/defaultQuotesAzVoyageCalcQuoteResp";
import { QuotesAzVoyageCalcQuoteResp } from "&app/agent-modules/models/azVoyage.module";
import {
  QuotesMoloMoloCalcQuoteDTO,
  QuotesSaveQuoteDTO,
  QuotesSaveQuoteResponse,
  MoloMoloQuoteData,
  ViewsQuotesDTO,
  QuotesQuoteData,
  SaveBeforePaymentResponse,
} from "&app/agent-modules/models/molo-molo.module";
import { HttpParams } from "@angular/common/http";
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
        MoloMoloQuoteData
      >(`${this.quoteEndpoint}/molo-molo/cal-quote`, values)
      .pipe(
        map((responses: MoloMoloQuoteData) => responses),
        catchError((error) => error),
      );
  }

  postQuotesSaveQuote(values: QuotesSaveQuoteDTO) {
    return this.apiService
      ._post<
        QuotesSaveQuoteDTO,
        QuotesSaveQuoteResponse
      >(`${this.quoteEndpoint}/molo-molo/save-quote`, values)
      .pipe(
        map((responses: QuotesSaveQuoteResponse) => responses),
        catchError((error) => error),
      );
  }

  postMoloMoloSaveBeforePayment(values: { data: string }) {
    return this.apiService
      ._post<
        { data: string },
        SaveBeforePaymentResponse
      >(`${this.subscriptionEndpoint}/SaveBeforePaymentLifeMoloMolo`, values)
      .pipe(
        map((responses) => responses),
        catchError((error) => error),
      );
  }

  postViewQuotesQuote(values: ViewsQuotesDTO) {
    const option = new HttpParams().set("quoteid", values.quoteid);
    return this.apiService
      ._get<QuotesQuoteData>(
        `${this.quoteEndpoint}/molo-molo/view-quote`,
        option,
      )
      .pipe(
        map((responses) => responses.saveQuoteReqObj),
        catchError((error) => error),
      );
  }
}
