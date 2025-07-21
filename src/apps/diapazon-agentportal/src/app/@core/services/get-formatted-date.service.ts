import { DatePipe } from "@angular/common";
import { Injectable } from "@angular/core";

@Injectable({
  providedIn: "root",
})
export class FormattedDateService {
  constructor(private datePipe: DatePipe) {}

  getFormattedDate(dateString: string): string {
    const dateFormats: string[] = ["dd-MM-yyyy", "MM-dd-yyyy", "yyyy-MM-dd"]; // Possible date formats
    let formattedDate: string;

    for (const format of dateFormats) {
      const dateObject = this.parseDate(dateString, format);
      if (dateObject) {
        formattedDate = this.datePipe.transform(dateObject, "yyyy-MM-dd");
        break;
      }
    }

    if (!formattedDate) {
      console.error("Unable to parse date:", dateString);
      return undefined;
    }
    return formattedDate;
  }

  parseDate(dateString: string, format: string): Date | null {
    const parts = dateString.split(/[^0-9]/);
    const formatParts = format.split(/[^dMy]/);

    if (parts.length !== formatParts.length) {
      return undefined;
    }

    const dateValues: Record<string, number> = {};
    for (let i = 0; i < parts.length; i++) {
      dateValues[formatParts[i]] = parseInt(parts[i], 10);
    }

    const year = dateValues["yyyy"] || dateValues["yy"];
    const month = dateValues["MM"] - 1;
    const day = dateValues["dd"];

    return new Date(year, month, day);
  }
}
