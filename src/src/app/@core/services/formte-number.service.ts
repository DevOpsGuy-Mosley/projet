import { Injectable } from "@angular/core";

@Injectable({
  providedIn: "root",
})
export class FormateNumbeService {
  handleFormateCurrentNumber(value: number | string): string {
    const numberToFormat = Number(value);

    if (isNaN(numberToFormat)) {
      return "0"; // Return a default value if the input is not a valid number
    }

    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "XOF",
    }).format(numberToFormat);
  }

  handleFormateNumber(value: number) {
    const formatNumber = new Intl.NumberFormat().format(value);
    return formatNumber;
  }
}
