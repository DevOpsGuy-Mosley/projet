import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CommonService {

  amountnumber:number;
  constructor() {}

  //this function convert string to date.Examples like given below
  // stringToDate("17/9/2014","dd/MM/yyyy","/");
  // stringToDate("9/17/2014","mm/dd/yyyy","/")
  // stringToDate("9-17-2014","mm-dd-yyyy","-")
  stringToDate(_date: string, _format: string, _delimiter: string) {
    var formatLowerCase = _format.toLowerCase();
    var formatItems = formatLowerCase.split(_delimiter);
    var dateItems = _date.split(_delimiter);
    var monthIndex = formatItems.indexOf('mm');
    var dayIndex = formatItems.indexOf('dd');
    var yearIndex = formatItems.indexOf('yyyy');
    var month = parseInt(dateItems[monthIndex]);
    month -= 1;
    var year = parseInt(dateItems[yearIndex]);
    var day = parseInt(dateItems[dayIndex]);
    var formatedDate = new Date(year, month, day);
    return formatedDate;
  }
   toTimestamp(strDate:string){
    var datum = Date.parse(strDate); return datum/1000;
  }

  currencyToNumber(amount:string){

    this.amountnumber= Number(amount.toString().replace(/^ +/,'').replace(/\D/g,''));
    return this.amountnumber;

  }
}
