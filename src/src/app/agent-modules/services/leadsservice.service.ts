import { HttpClient, HttpParams } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import {
  AddleadInfo,
  AddleadResp,
  AddleadUploadcsvInfo,
  AddleadUploadcsvResp,
  GetAllLeadResp,
  LeadsModels,
  leadConvertInfo,
  leadConvertInforesp,
  leadSendOtpInfo,
  leadSendOtpresp,
  leadValidateOtpInfo,
  leadValidateOtpresp,
} from "../models/LeadsDS";
import { ApiService } from "&app/@core/services/api.service";
import { BehaviorSubject, Observable, catchError, map, tap } from "rxjs";
import { formatToStandartDate } from "&app/@core/utils/format-date";
import { DatePipe } from "@angular/common";

@Injectable({
  providedIn: "root",
})
export class LeadsserviceService {
  leadsSuject = new BehaviorSubject<LeadsModels[]>([]);
  leads$: Observable<LeadsModels[]> = this.leadsSuject.asObservable();

  customerEndpoint = "api/customer";

  addleadResp: AddleadResp;
  getAllleadResp: GetAllLeadResp;
  leadID: string;
  addleadUploadcsvResp: AddleadUploadcsvResp;
  filecount: string;
  phoneno: string;
  email: string;
  constructor(
    private http: HttpClient,
    private apiService: ApiService,
    private datepipe: DatePipe,
  ) {
    this.getAllLeads().subscribe();
  }

  getAllLeads() {
    return this.apiService
      ._get<GetAllLeadResp>(`${this.customerEndpoint}/GetAllLeads`)
      .pipe(
        map((response) => {
          response.leadDetailslist.map((value) => {
            return (value.dateforContact = formatToStandartDate(
              value.dateforContact,
              this.datepipe,
            ) as string);
          });
          response.leadDetailslist = response.leadDetailslist.sort(
            (a: { leadID: string }, b: { leadID: string }) =>
              Number(b.leadID) - Number(a.leadID),
          );
          return response;
        }),

        tap((leads) => {
          leads.leadDetailslist = leads.leadDetailslist.filter(
            (lead) =>
              lead.status !== "Customer Exists" &&
              lead.status !== "Lead Converted",
          );
          return this.leadsSuject.next(leads.leadDetailslist);
        }),
      );
  }

  getLeadsByStore(): Observable<LeadsModels[]> {
    return this.leads$.pipe(
      map((leads) => {
        return leads.sort((a, b) => Number(b.leadID) - Number(a.leadID));
      }),
    );
  }

  addLeads(addleadInfo: AddleadInfo) {
    return this.apiService
      ._post<
        AddleadInfo,
        AddleadResp
      >(`${this.customerEndpoint}/AddLead`, addleadInfo)
      .pipe(
        map((response) => {
          console.error("AddLead response", response);
          return response;
        }),
        tap((addleadResp) => this.setLeadsData(addleadResp)),
        catchError((error) => {
          console.error("AddLead failed catchError", error);
          return error; // Properly wrap the error in an observable
        }),
      );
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

  setAllLeadsData(value: GetAllLeadResp) {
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
          return response;
        }),
      );
  }

  getLeadByEmail(email: string) {
    const option = new HttpParams().set("email", email);
    return this.apiService
      ._get<LeadsModels>(`${this.customerEndpoint}/GetLeadDetails`, option)
      .pipe(map((response) => response));
  }
}
