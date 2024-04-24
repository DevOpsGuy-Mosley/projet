import { HttpClient, HttpParams } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import {
  AddleadInfo,
  AddleadResp,
  AddleadUploadcsvInfo,
  AddleadUploadcsvResp,
  GetAllleadResp,
  LeadsModels,
  leadConvertInfo,
  leadConvertInforesp,
  leadSendOtpInfo,
  leadSendOtpresp,
  leadValidateOtpInfo,
  leadValidateOtpresp,
} from "../models/LeadsDS";
import { ApiService } from "&app/@core/services/api.service";
import { map } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class LeadsserviceService {
  customerEndpoint = "api/customer";

  addleadResp: AddleadResp;
  getAllleadResp: GetAllleadResp;
  leadID: string;
  addleadUploadcsvResp: AddleadUploadcsvResp;
  filecount: string;
  phoneno: string;
  email: string;
  constructor(
    private http: HttpClient,
    private apiService: ApiService,
  ) {}

  getAllLeads() {
    return this.apiService
      ._get<GetAllleadResp>(`${this.customerEndpoint}/GetAllLeads`)
      .pipe(map((response) => response));
  }

  getLeadByEmail(email: string) {
    return this.apiService
      ._get<GetAllleadResp>(`${this.customerEndpoint}/GetAllLeads`)
      .pipe(
        map((response) =>
          response.leadDetailslist.find(
            (lead: LeadsModels) => lead.emailID === email,
          ),
        ),
      );
  }

  AddLeads(vlue: AddleadInfo) {
    const urls = environment.serverUrl + "api/customer/AddLeads";
    const response = this.http.post<AddleadResp>(urls, vlue);
    return response;
  }

  UpdateLeads(vlue: AddleadInfo) {
    const urls = environment.serverUrl + "api/customer/UpdateLeadDetails";
    const response = this.http.post<AddleadResp>(urls, vlue);
    return response;
  }

  UploadLeads(vlue: AddleadUploadcsvInfo) {
    const urls = environment.serverUrl + "api/customer/UploadLeadCsv";
    const response = this.http.post<AddleadUploadcsvResp>(urls, vlue);
    return response;
  }

  SendLeadMobileOtp(vlue: leadSendOtpInfo) {
    const urls = environment.serverUrl + "api/customer/SendLeadMobileOtp";
    const response = this.http.post<leadSendOtpresp>(urls, vlue);
    return response;
  }

  async ValidateLeadMobileOtp(vlue: leadValidateOtpInfo) {
    const urls = environment.serverUrl + "api/customer/ValidateLeadMobileOtp";
    const response = await this.http.post<leadValidateOtpresp>(urls, vlue);
    return response;
  }

  async ConvertLead(vlue: leadConvertInfo) {
    const urls = environment.serverUrl + "api/customer/ConvertLead";
    const response = await this.http.post<leadConvertInforesp>(urls, vlue);

    return response;
  }

  setLeadsData(value: AddleadResp) {
    this.addleadResp = value;
  }
  getLeadsData() {
    return this.addleadResp;
  }

  setAllLeadsData(value: GetAllleadResp) {
    this.getAllleadResp = value;
  }
  getAllLeadsData() {
    return this.getAllleadResp;
  }

  setLeadID(data: string) {
    this.leadID = data;
  }

  getLeadID() {
    return this.leadID;
  }

  setphoneno(data: string) {
    this.phoneno = data;
  }
  getphoneno() {
    return this.phoneno;
  }

  setemail(data: string) {
    this.email = data;
  }
  getemail() {
    return this.email;
  }

  setAddleadUploadcsvResp(value: AddleadUploadcsvResp) {
    this.addleadUploadcsvResp = value;
  }
  getAddleadUploadcsvResp() {
    return this.addleadUploadcsvResp;
  }

  setfilecount(data: string) {
    this.filecount = data;
  }
  getfilecount() {
    return this.filecount;
  }

  uniqueEmailValidators(email: string) {
    const option = new HttpParams().set("email", email);
    return this.apiService
      ._get<string>(`${this.customerEndpoint}/IsLeadExist`, option)
      .pipe(
        map((response) => {
          console.log("response", response);
          return response;
        }),
      );
  }
}
