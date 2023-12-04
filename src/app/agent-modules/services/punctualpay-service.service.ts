import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import {
  PonctualContractCheckingReq,
  PunctualSrchDtlsResp,
} from "../models/PunctualpayDS";

@Injectable({
  providedIn: "root",
})
export class PunctualpayServiceService {
  punctualSrchDtlsResp: PunctualSrchDtlsResp;

  constructor(private http: HttpClient) {}

  SearchContract(vlue: PonctualContractCheckingReq) {
    const urls = environment.serverUrl + "api/PonctualPayment/SearchContract";
    const response = this.http.post<PunctualSrchDtlsResp>(urls, vlue);
    return response;
  }

  setPunctualPayResponse(value: PunctualSrchDtlsResp) {
    this.punctualSrchDtlsResp = value;
  }
  getPunctualPayResponse() {
    return this.punctualSrchDtlsResp;
  }
}
