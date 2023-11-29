import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import {
  SharebrochureParam,
  SharebrochureResp,
} from "../models/AgentPoliciesDS";
import { ProductShare } from "../models/commonDS";

@Injectable({
  providedIn: "root",
})
export class BrochureShareServiceService {
  productShare: ProductShare;

  share: string;
  constructor(private http: HttpClient) {}
  setShareProduct(data: ProductShare) {
    this.productShare = data;
  }
  getShareProduct() {
    return this.productShare;
  }

  ShareBrochure(vlue: SharebrochureParam) {
    const urls = environment.serverUrl + "api/InfoService/Sharebrochure";
    const response = this.http.post<SharebrochureResp>(urls, vlue);
    return response;
  }
}
