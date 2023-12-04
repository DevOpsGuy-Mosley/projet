import { Injectable } from "@angular/core";

@Injectable({
  providedIn: "root",
})
export class CommonService {
  amountnumber: number;

  stringToDate(_date: string, _format: string, _delimiter: string) {
    const formatLowerCase = _format.toLowerCase();
    const formatItems = formatLowerCase.split(_delimiter);
    const dateItems = _date.split(_delimiter);
    const monthIndex = formatItems.indexOf("mm");
    const dayIndex = formatItems.indexOf("dd");
    const yearIndex = formatItems.indexOf("yyyy");
    let month = parseInt(dateItems[monthIndex]);
    month -= 1;
    const year = parseInt(dateItems[yearIndex]);
    const day = parseInt(dateItems[dayIndex]);
    const formatedDate = new Date(year, month, day);
    return formatedDate;
  }
  toTimestamp(strDate: string) {
    const datum = Date.parse(strDate);
    return datum / 1000;
  }

  currencyToNumber(amount: string) {
    this.amountnumber = Number(
      amount.toString().replace(/^ +/, "").replace(/\D/g, "")
    );
    return this.amountnumber;
  }
}
