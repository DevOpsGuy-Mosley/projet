import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AbstractControl, ValidatorFn } from '@angular/forms';
import { environment } from 'src/environments/environment';
import { LifeQuoteProtectaresp, LifeQuoteProtectarespReq, SaveLifeQuoteValuesResp, SaveProtectaQuoteValuesReq } from '../models/LifeQuoteCalcProtDS';

@Injectable({
  providedIn: 'root'
})
export class LifequotecalcprotServiceService {

  lifeQuoteProtectaresp:LifeQuoteProtectaresp

  constructor(private http: HttpClient) { }

  LifeQuoteCalcProt(vlue: LifeQuoteProtectarespReq) {

    let urls = environment.serverUrl + "api/Quote/CalcLifeQuoteProtecta";
    let response = this.http.post<LifeQuoteProtectaresp>(urls, vlue);
    return response;
  }

  LifeQuoteCalcProtSave(vlue: SaveProtectaQuoteValuesReq) {

    let urls = environment.serverUrl + "api/Quote/SaveCustomerProtectaQuotes";
    let response = this.http.post<SaveLifeQuoteValuesResp>(urls, vlue);
    return response;
  }

  setProtSubDetails(value: LifeQuoteProtectaresp) {
    this.lifeQuoteProtectaresp = value;
  }
  getProtSubDetails(){
    return this.lifeQuoteProtectaresp;
  }

  greaterThanTenLakhValidator(): ValidatorFn|null {
 
    return (control: AbstractControl): { [key: string]: any } => {
      let isInValid:boolean=true;

      let contbn:string=control.value;
    let contrbnvalue=contbn.replace(/\s/g, '');

    if(Number(contrbnvalue)>=1000000 && Number(contrbnvalue)<=7000000){
      isInValid=false;
    }
    else{
      isInValid=true;
  
    }

    return isInValid ? {'greaterthantenlakh':  isInValid} : {};
    };
  } 
}
