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
 subscriptionEndpoint =' api/Subscription'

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

  getAgentQuotes(params?:any) {
    return this.apiService._get(`${this.quoteEndpoint}/GetAgentQuotes`, params).pipe(
      map((response: any) => response),
      tap((agentQuotes) => this.agentQuotesSuject.next(agentQuotes)),
      catchError((error: any) => throwError(() => new Error(error))),
    )
  }

  getAgentQuotesByStore(): Observable<QuoteDetailsResp> {
    return this.agentQuotes$.pipe(map((agentQuotes) => agentQuotes));
  }

  LifeQuotesView(values: ViewLifeQuotesReq):Observable<any> {
    return this.apiService._post(`${this.quoteEndpoint}/ViewLifeQuotes`, values).pipe(
      map((responses:any) => responses),
      catchError((error) => throwError(() => new Error(error))),
    );
  }

  viewProtectaQuotes(values: ViewLifeQuotesReq):Observable<ViewprotectaQuoteResp> {
    return this.apiService._post(`${this.quoteEndpoint}/ViewProtectaQuotes`, values).pipe(
      map((responses:any) => responses),
      catchError((error) => throwError(() => new Error(error))),
    );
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

   ConcludeLifeSubscription(values: ConcludSubsLife) {
    return this.apiService._post(`${this.subscriptionEndpoint}/ConcludelifeSubscrption`, values).pipe(
      map((responses:any) => responses),
      catchError((error) => throwError(() => new Error(error))),
    );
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
