import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import { QueriesDetailsRep } from "../models/InfoServiceDS";
import { SubmitaQueryResp, SubmitQueryReq } from "../models/QueryDS";
import { QuotecustomerquryData } from "&app/@shares";

@Injectable({
  providedIn: "root",
})
export class QueryServiceService {
  queriesDetailsRep: QueriesDetailsRep;
  reqid: string;
  private _quotecustomerquryData: QuotecustomerquryData;

  constructor(private http: HttpClient) {}

  SubmitQuery(vlue: SubmitQueryReq) {
    const urls = environment.serverUrl + "api/InfoService/SubmitaQuery";
    const response = this.http.post<SubmitaQueryResp>(urls, vlue);
    return response;
  }

  setQueryDetails(value: QueriesDetailsRep) {
    this.queriesDetailsRep = value;
  }
  getQueryDetails() {
    return this.queriesDetailsRep;
  }

  setReqId(requestID: string) {
    this.reqid = requestID;
  }
  getReqId() {
    return this.reqid;
  }

  get quotecustomerquryData() {
    return this._quotecustomerquryData;
  }

  set quotecustomerquryData(value: QuotecustomerquryData) {
    this._quotecustomerquryData = value;
  }
}
