import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { ClaimDetailsRep, ClaimsListParam, FaqDetailsRep, FaqListParam, GetVechDetailsParam, QueriesDetailsRep, QueriesListParam, SubmitAPAClaimInfo, SubmitAutoClaimInfo, SubmitClaimInfo, SubmitClaimInfoResp, VechDetails } from '../models/InfoServiceDS';

@Injectable({
  providedIn: 'root'
})
export class InfoserviceServiceService {

  constructor(private http: HttpClient) { }

  LifeClaimSubmit(vlue: SubmitClaimInfo) {

    let urls = environment.serverUrl + "api/InfoService/SubmitClaimRequest";
    let response = this.http.post<SubmitClaimInfoResp>(urls, vlue);
    return response;
  }

  ApaClaimSubmit(vlue: SubmitAPAClaimInfo) {

    let urls = environment.serverUrl + "api/InfoService/SubmitClaimAPARequest";
    let response = this.http.post<SubmitClaimInfoResp>(urls, vlue);
    return response;
  }

  AutoClaimSubmit(vlue: SubmitAutoClaimInfo) {

    let urls = environment.serverUrl + "api/InfoService/SubmitAutoClaimRequest";
    let response = this.http.post<SubmitClaimInfoResp>(urls, vlue);
    return response;
  }

  GetFaqInfo(vlue: FaqListParam ) {

    let urls = environment.serverUrl + "api/InfoService/GetFaqList";
    let response = this.http.post<FaqDetailsRep>(urls, vlue);
    return response;
  }

  QueriesList(vlue: QueriesListParam ) {

    let urls = environment.serverUrl + "api/InfoService/GetQueriesList";
    let response = this.http.post<QueriesDetailsRep>(urls, vlue);
    return response;
  }

  ClaimsList(vlue: ClaimsListParam ) {

    let urls = environment.serverUrl + "api/InfoService/GetClaimsList";
    let response = this.http.post<ClaimDetailsRep>(urls, vlue);
    return response;
  }

  VehicleList(vlue: GetVechDetailsParam ) {

    let urls = environment.serverUrl + "api/InfoService/VechDetails";
    let response = this.http.post<VechDetails>(urls, vlue);
    return response;
  }

  faqItems:string='';
  faqName:string='';
  contribution:string='';
  nocontribution:number;
  amount:string;

  fn_gSetFaqItems(data:string)
  {
    this.faqItems=data;
  }
   fn_gGetFaqItems()
  {
    return this.faqItems;
  }
  fn_gSetFaqName(data:string)
  {
    this.faqName=data;
  }
   fn_gGetFaqName()
  {
    return this.faqName;
  }

  fn_gSetContribution(data:string)
  {
    this.contribution=data;
  }
   fn_gGetContribution()
  {
    return this.contribution;
  }

  fn_gSetNoContribution(data:number)
  {
    this.nocontribution=data;
  }
   fn_gGetNoContribution()
  {
    return this.nocontribution;
  }


  fn_gSetConfirmAmount(data:string)
  {
    this.amount=data;
  }
   fn_gGetConfirmAmount()
  {
    return this.amount;
  }



}
