import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AbstractControl, ValidatorFn } from '@angular/forms';
import { environment } from 'src/environments/environment';
import { ApaQuoteCalcReq, ApaQuoteCalcResp, SaveApaQuoteCalcValuesReq, SaveApaQuoteCalcValuesResp } from '../models/NonLifeQuoteDs';

@Injectable({
  providedIn: 'root'
})
export class NonlifequotecalcapaServiceService {

  apaQuoteCalcResp:ApaQuoteCalcResp;
    
  savequote:SaveApaQuoteCalcValuesReq;

  constructor(private http: HttpClient) { }

  NonLifeQuoteCalcApa(vlue: ApaQuoteCalcReq) {

    let urls = environment.serverUrl + "api/Quote/CalcApaQuote";
    let response = this.http.post<ApaQuoteCalcResp>(urls, vlue);
    return response;
  }
  NonLifeQuoteCalcApaSave(vlue: SaveApaQuoteCalcValuesReq) {

    let urls = environment.serverUrl + "api/Quote/SaveCustomerAPAQuotes";
    let response = this.http.post<SaveApaQuoteCalcValuesResp>(urls, vlue);
    return response;
  }
  setAPASubDetails(value: ApaQuoteCalcResp) {
    this.apaQuoteCalcResp = value;
  }
  getAPASubDetails(){
    return this.apaQuoteCalcResp;
  }


  setSaveQuote(data:SaveApaQuoteCalcValuesReq)
  {
    this.savequote=data;
  }

  getSaveQuote()
  {
    return this.savequote;

  }

  tenLakhFiveCroreValidator(): ValidatorFn|null {
 
    return (control: AbstractControl): { [key: string]: any } => {
      let isInValid:boolean=true;

      let amount:string=control.value;
    let amountvalue=amount.replace(/\s/g, '');

    if(Number(amountvalue)>=1000000 && Number(amountvalue)<=50000000){
      isInValid=false;
    }
    else{
      isInValid=true;
  
    }

    return isInValid ? {'greaterthantenlakh':  isInValid} : {};
    };
  } 

  oneLakhTenLkahValidator(): ValidatorFn|null {
 
    return (control: AbstractControl): { [key: string]: any } => {
      let isInValid:boolean=true;

      let amount2:string=control.value;
    let amountvalue2=amount2.replace(/\s/g, '');

    if(Number(amountvalue2)>=100000 && Number(amountvalue2)<=1000000){
      isInValid=false;
    }
    else{
      isInValid=true;
  
    }

    return isInValid ? {'greaterthanonelakh':  isInValid} : {};
    };
  } 


}
