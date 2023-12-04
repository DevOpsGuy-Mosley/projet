import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import {
  EditAPAContractRequestInfo,
  EditAutoContractRequestInfo,
  EditContractRequestInfo,
  EditContractResponseInfo,
} from "../models/PolicyUpate";

@Injectable({
  providedIn: "root",
})
export class PolicyUpdateServiceService {
  constructor(private http: HttpClient) {}

  UpdateLifePolicy(vlue: EditContractRequestInfo) {
    const urls = environment.serverUrl + "api/InfoService/EditPolicyRequests";
    const response = this.http.post<EditContractResponseInfo>(urls, vlue);
    return response;
  }

  UpdateAutoPolicy(vlue: EditAutoContractRequestInfo) {
    const urls =
      environment.serverUrl + "api/InfoService/EditAutoPolicyRequests";
    const response = this.http.post<EditContractResponseInfo>(urls, vlue);
    return response;
  }

  UpdateApaPolicy(vlue: EditAPAContractRequestInfo) {
    const urls =
      environment.serverUrl + "api/InfoService/EditAPAPolicyRequests";
    const response = this.http.post<EditContractResponseInfo>(urls, vlue);
    return response;
  }

  viewLifeReq = "";
  g_fnSetViewLifeReq(data: string) {
    this.viewLifeReq = data;
  }

  g_fnGetViewLifeReq() {
    return this.viewLifeReq;
  }

  viewAutoReq = "";
  g_fnSetViewAutoReq(data: string) {
    this.viewAutoReq = data;
  }

  g_fnGetViewAutoReq() {
    return this.viewAutoReq;
  }

  viewApaReq = "";
  g_fnSetViewApaReq(data: string) {
    this.viewApaReq = data;
  }

  g_fnGetViewApaReq() {
    return this.viewApaReq;
  }
}
