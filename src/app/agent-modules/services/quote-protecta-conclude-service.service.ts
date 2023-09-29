
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { AZProductSubConcludeReq, AZProductSubConcludeResp } from '../models/ProtectaConcludeDS';

@Injectable({
  providedIn: 'root'
})
export class QuoteProtectaConcludeServiceService {

  constructor(private http: HttpClient) { }

  ConcludeProtecta(vlue: AZProductSubConcludeReq) {

    let urls = environment.serverUrl + "api/Quote/AzProtectaSubConclude";
    let response = this.http.post<AZProductSubConcludeResp>(urls, vlue);
    return response;
  }

  
}

