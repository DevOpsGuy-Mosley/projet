import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { EditAPAContractRequestInfo, EditAutoContractRequestInfo, EditContractRequestInfo, EditContractResponseInfo } from '../models/PolicyUpate';

@Injectable({
  providedIn: 'root'
})
export class PolicyUpdateServiceService {

  constructor(private http: HttpClient) { }

  UpdateLifePolicy(vlue: EditContractRequestInfo) {

    let urls = environment.serverUrl + "api/InfoService/EditPolicyRequests";
    let response = this.http.post<EditContractResponseInfo>(urls, vlue);
    return response;
  }

  UpdateAutoPolicy(vlue: EditAutoContractRequestInfo) {

    let urls = environment.serverUrl + "api/InfoService/EditAutoPolicyRequests";
    let response = this.http.post<EditContractResponseInfo>(urls, vlue);
    return response;
  }

  UpdateApaPolicy(vlue: EditAPAContractRequestInfo) {

    let urls = environment.serverUrl + "api/InfoService/EditAPAPolicyRequests";
    let response = this.http.post<EditContractResponseInfo>(urls, vlue);
    return response;
  }

  viewLifeReq: string = '';
  g_fnSetViewLifeReq(data: string) {
    this.viewLifeReq = data;
  }

  g_fnGetViewLifeReq() {
    return this.viewLifeReq;
  }

  viewAutoReq: string = '';
  g_fnSetViewAutoReq(data: string) {
    this.viewAutoReq = data;
  }

  g_fnGetViewAutoReq() {
    return this.viewAutoReq;
  }

  viewApaReq: string = '';
  g_fnSetViewApaReq(data: string) {
    this.viewApaReq = data;
  }

  g_fnGetViewApaReq() {
    return this.viewApaReq;
  }
 

}
