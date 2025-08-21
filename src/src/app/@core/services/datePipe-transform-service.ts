import { DatePipe } from "@angular/common";
import { Injectable } from "@angular/core";

@Injectable({
  providedIn: "root",
})
export class DatePipeTransformService {
  constructor(private datepipe: DatePipe) {}

  dateTransfom(dataToFormate: Date, FormatDate: string) {
    return this.datepipe.transform(dataToFormate, FormatDate) ?? "";
  }
  dateTransform(dataToFormate: Date, FormatDate: string) {
    return this.datepipe.transform(dataToFormate, FormatDate) ?? "";
  }
}
