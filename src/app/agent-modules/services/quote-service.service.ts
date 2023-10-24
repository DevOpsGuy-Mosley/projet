import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { ViewAutoQuoteResp, ViewMotorcycleQuoteResp } from '../models/NonLifeQuoteDs';
import { AZProductSubConcludeReq, AZProductSubConcludeResp } from '../models/ProtectaConcludeDS';
import { QuoteDetailsReq, QuoteDetailsResp, ViewapaQuoteResp, ViewLifeQuoteResp, ViewLifeQuotesReq, ViewprotectaQuoteResp } from '../models/QuotesDS';
import { ConcludSubsLife } from '../models/subscriptionDS';
import { BehaviorSubject, Observable, catchError, map, tap, throwError } from 'rxjs';
import { ApiService } from '&app/@core/services/api.service';

@Injectable({
  providedIn: 'root'
})
export class QuoteServiceService {
  quoteEndpoint = "api/Quote";

  viewLifeQuoteResp:ViewLifeQuoteResp;
  viewprotectaQuoteResp:ViewprotectaQuoteResp;
  viewapaQuoteResp:ViewapaQuoteResp;
  viewAutoQuoteResp:ViewAutoQuoteResp;
  viewMotorcycleQuoteResp:ViewMotorcycleQuoteResp;
  quoteDetailsResp: QuoteDetailsResp;

  agentcode:string;
  quoteid:string

  defaultData = {
    quoteDetails: [],
    apiStatus: false,
    totalquoteCount: 0,
  activequoteCount: 0,
  expiredquoteCount: 0,
  expiringquoteCount: 0,
  convertedquoteCount: 0,}

  agentQuotesSuject = new BehaviorSubject<QuoteDetailsResp>(this.defaultData);
  agentQuotes$: Observable<QuoteDetailsResp> =
    this.agentQuotesSuject.asObservable();

   

  constructor(private http: HttpClient, private apiService:ApiService) { 
    this.getAgentQuotes().subscribe()
  }

  getAgentQuotes(params?: {
    agentCode: string;
}) {
    // let urls = environment.serverUrl + "api/Quote/GetAgentQuotes";
    // let response = this.http.post<QuoteDetailsResp>(urls, vlue);
    // return response;

    return this.apiService._post(`${this.quoteEndpoint}/GetAgentQuotes`, params).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(() => new Error(error))),
      tap((agentQuotes) => this.agentQuotesSuject.next(agentQuotes))
    )
  }

  getAgentQuotesByStore(): Observable<QuoteDetailsResp> {
    return this.agentQuotes$.pipe(map((agentQuotes) => agentQuotes));
  }

  LifeQuotesView(vlue: ViewLifeQuotesReq) {
    let urls = environment.serverUrl + "api/Quote/ViewLifeQuotes";
    let response = this.http.post<ViewLifeQuoteResp>(urls, vlue);
    return response;
  }

  ProtectaQuoteView(vlue: ViewLifeQuotesReq) {
    let urls = environment.serverUrl + "api/Quote/ViewProtectaQuotes";
    let response = this.http.post<ViewprotectaQuoteResp>(urls, vlue);
    return response;
  }

  APAQuoteView(vlue: ViewLifeQuotesReq) {

    let urls = environment.serverUrl + "api/Quote/ViewAPAQuotes";
    let response = this.http.post<ViewapaQuoteResp>(urls, vlue);
    return response;
  }

  AutoQuoteView(vlue: ViewLifeQuotesReq) {

    let urls = environment.serverUrl + "api/Quote/ViewAutoQuotes";
    let response = this.http.post<ViewAutoQuoteResp>(urls, vlue);
    return response;
  }

  MotorQuoteView(vlue: ViewLifeQuotesReq) {

    let urls = environment.serverUrl + "api/Quote/ViewQuotesMotorCycle";
    let response = this.http.post<ViewMotorcycleQuoteResp>(urls, vlue);
    return response;
  }

  ConcludeProtectaSubscription(vlue: AZProductSubConcludeReq) {

    let urls = environment.serverUrl + "api/Quote/AzProtectaSubConclude";
    let response = this.http.post<AZProductSubConcludeResp>(urls, vlue);
    return response;
  }

  async ConcludeLifeSubscription(vlue: ConcludSubsLife) {

    let urls = environment.serverUrl + "api/Subscription/ConcludelifeSubscrption";
    let response = this.http.post(urls, vlue);
    return response;
  }



  setLifeQuoteDetails(value: ViewLifeQuoteResp) {
    this.viewLifeQuoteResp = value;
  }
  getLifeQuoteDetails(){
    return this.viewLifeQuoteResp;
  }

  setQuoteDetails(value: QuoteDetailsResp) {
    this.quoteDetailsResp = value;
  }
  getQuoteDetails(){
    return this.quoteDetailsResp;
  }


  setProtectaQuoteDetails(value: ViewprotectaQuoteResp) {
    this.viewprotectaQuoteResp = value;
  }
  getProtectaQuoteDetails(){
    return this.viewprotectaQuoteResp;
  }

  setApaQuoteDetails(value:ViewapaQuoteResp ) {
    this.viewapaQuoteResp = value;

  }
  getApaQuoteDetails(){

    return this.viewapaQuoteResp;
  }
  setAutoQuoteDetails(value: ViewAutoQuoteResp) {
    this.viewAutoQuoteResp = value;

  }
  getAutoQuoteDetails(){

    return this.viewAutoQuoteResp;
  }

  setMotorQuoteDetails(value: ViewMotorcycleQuoteResp) {
    this.viewMotorcycleQuoteResp = value;

  }
  getMotorQuoteDetails(){

    return this.viewMotorcycleQuoteResp;
  }

  setAgentCode(data:string) {
    this.agentcode = data;

  }
  getAgentCode(){

    return this.agentcode;
  }

  setQuoteId(data:string) {
    this.quoteid = data;

  }
  getQuoteId(){

    return this.quoteid;
  }



}
