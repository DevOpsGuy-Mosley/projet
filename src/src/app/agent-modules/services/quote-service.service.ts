import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import {
  NewViewAutoQuoteResp,
  ViewAutoQuoteResp,
  ViewMotorcycleQuoteResp,
} from "../models/NonLifeQuoteDs";
import {
  AZProductSubConcludeReq,
  AZProductSubConcludeResp,
} from "../models/ProtectaConcludeDS";
import {
  AgentQuotes,
  PaidQuoteDetailsResp,
  QuoteDetailsResp,
  ViewapaQuoteResp,
  ViewLifeQuoteResp,
  ViewLifeQuotesReq,
  ViewprotectaQuoteResp,
} from "../models/QuotesDS";
import { ConcludSubsLife } from "../models/subscriptionDS";
import {
  BehaviorSubject,
  Observable,
  catchError,
  map,
  tap,
  // tap,
  throwError,
} from "rxjs";
import { ApiService } from "&app/@core/services/api.service";

@Injectable({
  providedIn: "root",
})
export class QuoteServiceService {
  quoteEndpoint = "api/Quote";
  subscriptionEndpoint = " api/Subscription";

  viewLifeQuoteResp: ViewLifeQuoteResp | undefined;
  viewprotectaQuoteResp: ViewprotectaQuoteResp | undefined;
  viewapaQuoteResp: ViewapaQuoteResp | undefined;
  viewAutoQuoteResp: ViewAutoQuoteResp | NewViewAutoQuoteResp | undefined;
  viewMotorcycleQuoteResp: ViewMotorcycleQuoteResp | undefined;
  quoteDetailsResp: QuoteDetailsResp | undefined;

  agentcode: string | undefined;
  quoteid: string | undefined;

  defaultData = {
    apiStatus: false,
    totalquoteCount: 0,
    activequoteCount: 0,
    expiredquoteCount: 0,
    expiringquoteCount: 0,
    convertedquoteCount: 0,
    quoteDetails: [
      {
        quoteID: 0,
        customerID: 0,
        customerName: "",
        productName: "",
        productCode: 0,
        quoteNumber: "",
        createdDate: "",
        guaranteedCapital: "",
        birthDate: "",
        contratNumber: "",
        emailID: "",
        expirationDate: "",
        orderId: "",
        status: "",
      },
    ],
  };

  paidQuotesByAgentInitialValue = {
    quoteDetails: [
      {
        createdDate: "",
        customerID: 0,
        customerName: "",
        expirationDate: "",
        guaranteedCapital: "",
        orderId: "",
        productCode: 0,
        productName: "",
        quoteID: 0,
        quoteNumber: "",
        status: "",
        emailID: "",
        birthDate: "",
        contratNumber: "",
      },
    ],
    apiStatus: false,
    apiErrorDtls: {
      actualError: "",
      errorrCode: 0,
      errorrMessage: "",
      errorrTitle: "",
    },
    totalquoteCount: 0,
    activequoteCount: 0,
    expiredquoteCount: 0,
    expiringquoteCount: 0,
    convertedquoteCount: 0,
  };

  newEmail: string;

  agentQuotesSuject = new BehaviorSubject<QuoteDetailsResp>(this.defaultData);
  agentQuotes$: Observable<QuoteDetailsResp> =
    this.agentQuotesSuject.asObservable();

  paidQuotesByAgentSuject = new BehaviorSubject<PaidQuoteDetailsResp>(
    this.paidQuotesByAgentInitialValue,
  );
  paidQuotesByAgent$: Observable<PaidQuoteDetailsResp> =
    this.paidQuotesByAgentSuject.asObservable();

  constructor(
    private http: HttpClient,
    private apiService: ApiService,
  ) {
    this.getAgentQuotes().subscribe();
    this.getPaidQuotesByAgent().subscribe();
  }

  getAgentQuotes(): Observable<AgentQuotes> {
    return this.apiService
      ._get<AgentQuotes>(`${this.quoteEndpoint}/GetQuotesByAgent`)
      .pipe(
        map((response) => {
          response.quoteDetails = response.quoteDetails.sort(
            (a, b) => b.quoteID - a.quoteID,
          );
          return response;
        }),
        tap((agentQuotes) => this.agentQuotesSuject.next(agentQuotes)),
      );
  }

  getAgentQuotesByStore(): Observable<QuoteDetailsResp> {
    return this.agentQuotes$.pipe(map((agentQuotes) => agentQuotes));
  }

  LifeQuotesView(values: ViewLifeQuotesReq): Observable<ViewLifeQuoteResp> {
    return this.apiService
      ._post<
        ViewLifeQuotesReq,
        ViewLifeQuoteResp
      >(`${this.quoteEndpoint}/ViewLifeQuotes`, values)
      .pipe(map((responses) => responses));
  }

  viewProtectaQuotes(values: ViewLifeQuotesReq) {
    return this.apiService
      ._post<
        ViewLifeQuotesReq,
        ViewprotectaQuoteResp
      >(`${this.quoteEndpoint}/ViewProtectaQuotes`, values)
      .pipe(map((responses) => responses));
  }

  APAQuoteView(vlue: ViewLifeQuotesReq) {
    const urls = environment.serverUrl + "api/Quote/ViewAPAQuotes";
    const response = this.http.post<ViewapaQuoteResp>(urls, vlue);
    return response;
  }

  AutoQuoteView(vlue: ViewLifeQuotesReq) {
    const urls = environment.serverUrl + "api/Quote/ViewAutoQuotes";
    const response = this.http.post<ViewAutoQuoteResp>(urls, vlue);
    return response;
  }

  MotorQuoteView(vlue: ViewLifeQuotesReq) {
    const urls = environment.serverUrl + "api/Quote/ViewQuotesMotorCycle";
    const response = this.http.post<ViewMotorcycleQuoteResp>(urls, vlue);
    return response;
  }

  ConcludeProtectaSubscription(vlue: AZProductSubConcludeReq) {
    const urls = environment.serverUrl + "api/Quote/AzProtectaSubConclude";
    const response = this.http.post<AZProductSubConcludeResp>(urls, vlue);
    return response;
  }

  ConcludeLifeSubscription(values: ConcludSubsLife) {
    return this.apiService
      ._post(`${this.subscriptionEndpoint}/ConcludelifeSubscrption`, values)
      .pipe(
        map((responses) => responses),
        catchError((error) => throwError(() => new Error(error))),
      );
  }

  setLifeQuoteDetails(value: ViewLifeQuoteResp) {
    this.viewLifeQuoteResp = value;
  }
  getLifeQuoteDetails() {
    return this.viewLifeQuoteResp;
  }

  setQuoteDetails(value: QuoteDetailsResp) {
    this.quoteDetailsResp = value;
  }
  getQuoteDetails() {
    return this.quoteDetailsResp;
  }

  setProtectaQuoteDetails(value: ViewprotectaQuoteResp) {
    this.viewprotectaQuoteResp = value;
  }
  getProtectaQuoteDetails() {
    return this.viewprotectaQuoteResp;
  }

  setApaQuoteDetails(value: ViewapaQuoteResp) {
    this.viewapaQuoteResp = value;
  }
  getApaQuoteDetails() {
    return this.viewapaQuoteResp;
  }
  setAutoQuoteDetails(value: ViewAutoQuoteResp | NewViewAutoQuoteResp) {
    this.viewAutoQuoteResp = value;
  }
  getAutoQuoteDetails() {
    return this.viewAutoQuoteResp;
  }

  setMotorQuoteDetails(value: ViewMotorcycleQuoteResp) {
    this.viewMotorcycleQuoteResp = value;
  }
  getMotorQuoteDetails() {
    return this.viewMotorcycleQuoteResp;
  }

  setAgentCode(data: string) {
    this.agentcode = data;
  }
  getAgentCode() {
    return this.agentcode;
  }

  setQuoteId(data: string) {
    this.quoteid = data;
  }
  getQuoteId() {
    return this.quoteid;
  }

  getPaidQuotesByAgent() {
    return this.apiService
      ._get<PaidQuoteDetailsResp>(`${this.quoteEndpoint}/GetPaidQuotesByAgent`)
      .pipe(
        map((responses) => responses),
        tap((paidQuotesByAgent) =>
          this.paidQuotesByAgentSuject.next(paidQuotesByAgent),
        ),
      );
  }

  getPaidQuotesByStore(): Observable<PaidQuoteDetailsResp> {
    return this.paidQuotesByAgent$.pipe(
      map((paidQuotesByAgent) => paidQuotesByAgent),
    );
  }

  get newSimulationEmail() {
    return this.newEmail;
  }

  set newSimulationEmail(email: string) {
    this.newEmail = email;
  }
}
