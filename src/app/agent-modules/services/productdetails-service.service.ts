import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { DMWAllProductsDetailsResp } from '../models/InfoServiceDS';

@Injectable({
  providedIn: 'root'
})
export class ProductdetailsServiceService {

  constructor(private http: HttpClient) { }

  GetPdtDetails() {

    let urls = environment.serverUrl + "api/InfoService/DMWAllProductDetails";
    let response = this.http.get<DMWAllProductsDetailsResp>(urls);
    return response;
  }
}
