import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ValidatorFn, AbstractControl } from '@angular/forms';
import { environment } from 'src/environments/environment';
import { LifeQuoteCalcRequest, LifeQuoteCalcResponseValues, SaveLifeQuoteValuesReq, SaveLifeQuoteValuesResp } from '../models/LifeQuoteCalcDS';

@Injectable({
  providedIn: 'root'
})
export class LifequotecalcServiceService {

 
  lifeQuoteCalcResponseValues:LifeQuoteCalcResponseValues;


  constructor(private http: HttpClient) { }

  

  LifeQuoteCalc(vlue: LifeQuoteCalcRequest) {

    let urls = environment.url + "api/Quote/CalcLifeQuote";
    let response = this.http.post<LifeQuoteCalcResponseValues>(urls, vlue);
    return response;
  }


  LifeQuoteCalcSave(vlue: SaveLifeQuoteValuesReq) {

    let urls = environment.url + "api/Quote/SaveCustomerQuotes";
    let response = this.http.post<SaveLifeQuoteValuesResp>(urls, vlue);
    return response;
  }


  setEtudesSubDetails(value: LifeQuoteCalcResponseValues) {
    this.lifeQuoteCalcResponseValues = value;
  }
  getEtudesSubDetails(){
    return this.lifeQuoteCalcResponseValues;
  }

  setSolidasSubDetails(value: LifeQuoteCalcResponseValues) {
    this.lifeQuoteCalcResponseValues = value;
    console.log('hello',this.lifeQuoteCalcResponseValues);
  }
  getSolidasSubDetails() {
    console.log('get',this.lifeQuoteCalcResponseValues);
    return this.lifeQuoteCalcResponseValues;
  }

  setRetraiteSubDetails(value: LifeQuoteCalcResponseValues) {
    this.lifeQuoteCalcResponseValues = value;
    console.log('hello',this.lifeQuoteCalcResponseValues);
  }
  getRetraiteSubDetails() {
    console.log('get',this.lifeQuoteCalcResponseValues);
    return this.lifeQuoteCalcResponseValues;
  }





  greaterthantenthousandValidator(): ValidatorFn|null {
 
    return (control: AbstractControl): { [key: string]: any } => {
      let isInValid:boolean=true;

      let contbn:string=control.value;
    let contrbnvalue=contbn.replace(/\s/g, '');

    if(Number(contrbnvalue)>=10000){
      isInValid=false;
    }
    else{
      isInValid=true;
  
    }

    return isInValid ? {'greaterthantenthousand':  isInValid} : {};
    };
  }
  
  greaterThanTenThousandValidator(): ValidatorFn|null {
 
    return (control: AbstractControl): { [key: string]: any } => {
      let isInValid:boolean=true;

      let contbn:string=control.value;
    let contrbnvalue=contbn.replace(/\s/g, '');

    if(Number(contrbnvalue)>=10000 && Number(contrbnvalue)<=15000){
      isInValid=false;
    }
    else{
      isInValid=true;
  
    }

    return isInValid ? {'greaterthantenthousand':  isInValid} : {};
    };
  } 

  greaterThanFifteenThousandValidator(): ValidatorFn|null {
 
    return (control: AbstractControl): { [key: string]: any } => {
      let isInValid:boolean=true;

      let contbn2:string=control.value;
    let contrbnvalue2=contbn2.replace(/\s/g, '');

    if(Number(contrbnvalue2)>=15000 && Number(contrbnvalue2)<=25000){
      isInValid=false;
    }
    else{
      isInValid=true;
  
    }

    return isInValid ? {'greaterthanfifteenthousand':  isInValid} : {};
    };
  } 

  greaterThanTwentyFiveThousandValidator(): ValidatorFn|null {
 
    return (control: AbstractControl): { [key: string]: any } => {
      let isInValid:boolean=true;

      let contbn3:string=control.value;
    let contrbnvalue3=contbn3.replace(/\s/g, '');

    if(Number(contrbnvalue3)>=25000 && Number(contrbnvalue3)<=35000){
      isInValid=false;
    }
    else{
      isInValid=true;
  
    }

    return isInValid ? {'greaterthantwentyfivethousand':  isInValid} : {};
    };
  } 

  greaterThanThirtyFiveThousandValidator(): ValidatorFn|null {
 
    return (control: AbstractControl): { [key: string]: any } => {
      let isInValid:boolean=true;

      let contbn4:string=control.value;
    let contrbnvalue4=contbn4.replace(/\s/g, '');

    if(Number(contrbnvalue4)>=35000 && Number(contrbnvalue4)<=50000){
      isInValid=false;
    }
    else{
      isInValid=true;
  
    }

    return isInValid ? {'greaterthanthirtyfivethousand':  isInValid} : {};
    };
  } 

  greaterThanFiftyThousandValidator(): ValidatorFn|null {
 
    return (control: AbstractControl): { [key: string]: any } => {
      let isInValid:boolean=true;

      let contbn5:string=control.value;
    let contrbnvalue5=contbn5.replace(/\s/g, '');

    if(Number(contrbnvalue5)>=50000){
      isInValid=false;
    }
    else{
      isInValid=true;
  
    }

    return isInValid ? {'greaterthanfiftyfivethousand':  isInValid} : {};
    };
  } 
  
}
