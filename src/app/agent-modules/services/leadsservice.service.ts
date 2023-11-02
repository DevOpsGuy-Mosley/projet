import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import {
  AddleadInfo,
  AddleadResp,
  AddleadUploadcsvInfo,
  AddleadUploadcsvResp,
  GetAllleadReq,
  GetAllleadResp,
  leadConvertInfo,
  leadConvertInforesp,
  leadSendOtpInfo,
  leadSendOtpresp,
  leadValidateOtpInfo,
  leadValidateOtpresp,
} from '../models/LeadsDS';
import { ApiService } from '&app/@core/services/api.service';
import { catchError, map, shareReplay, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LeadsserviceService {
  customerEndpoint = 'api/customer';

  addleadResp: AddleadResp;
  getAllleadResp: GetAllleadResp;
  leadID: string;
  addleadUploadcsvResp: AddleadUploadcsvResp;
  filecount: string;
  phoneno: string;
  email: string;
  constructor(private http: HttpClient, private apiService: ApiService) {}

  getAllLeads(params?: any) {
    return this.apiService
      ._get(`${this.customerEndpoint}/GetAllLeads`, params)
      .pipe(
        map((response: any) => response),
        catchError((error: any) => throwError(() => new Error(error)))
      );
  }

  AddLeads(vlue: AddleadInfo) {
    let urls = environment.serverUrl + 'api/customer/AddLeads';
    let response = this.http.post<AddleadResp>(urls, vlue);
    return response;
  }

  UpdateLeads(vlue: AddleadInfo) {
    let urls = environment.serverUrl + 'api/customer/UpdateLeadDetails';
    let response = this.http.post<AddleadResp>(urls, vlue);
    return response;
  }

  UploadLeads(vlue: AddleadUploadcsvInfo) {
    let urls = environment.serverUrl + 'api/customer/UploadLeadCsv';
    let response = this.http.post<AddleadUploadcsvResp>(urls, vlue);
    return response;
  }

  SendLeadMobileOtp(vlue: leadSendOtpInfo) {
    let urls = environment.serverUrl + 'api/customer/SendLeadMobileOtp';
    let response = this.http.post<leadSendOtpresp>(urls, vlue);
    return response;
  }

  async ValidateLeadMobileOtp(vlue: leadValidateOtpInfo) {
    let urls = environment.serverUrl + 'api/customer/ValidateLeadMobileOtp';
    let response = await this.http.post<leadValidateOtpresp>(urls, vlue);
    return response;
  }

  async ConvertLead(vlue: leadConvertInfo) {
    let urls = environment.serverUrl + 'api/customer/ConvertLead';
    let response = await this.http.post<leadConvertInforesp>(urls, vlue);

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
}
