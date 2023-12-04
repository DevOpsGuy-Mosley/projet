import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import { QueriesDetailsRep } from "../models/InfoServiceDS";
import { SubmitaQueryResp, SubmitQueryReq } from "../models/QueryDS";

@Injectable({
  providedIn: "root",
})
export class QueryServiceService {
  queriesDetailsRep: QueriesDetailsRep;
  reqid: string;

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
}
