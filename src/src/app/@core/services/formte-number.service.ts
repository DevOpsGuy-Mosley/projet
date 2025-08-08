import { Injectable } from "@angular/core";

@Injectable({
  providedIn: "root",
})
export class FormateNumbeService {
  // private readonly currencyFormatter = new Intl.NumberFormat("fr-FR", {
  //   style: "currency",
  //   currency: "XOF",
  //   minimumFractionDigits: 0,
  //   maximumFractionDigits: 0,
  // });

  private readonly numberFormatter = new Intl.NumberFormat("fr-FR");

  /**
   * Formats a value as CFA currency (e.g., 12000CFA)
   */
  formatCurrency(value: number | string): string {
    const number = Number(value);

    if (isNaN(number)) {
      return "0 F CFA";
    }

    // Format number without decimals, using fr-FR
    const formatted = new Intl.NumberFormat("fr-FR", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(number);

    // Replace narrow no-break spaces and non-breaking spaces with normal space
    const normalized = formatted
      .replace(/\u202F/g, " ") // narrow no-break space
      .replace(/\u00A0/g, " "); // non-breaking space

    return `${normalized} F CFA`;
  }

  /**
   * Formats a number with French locale (e.g., 12000 -> 12000)
   */
  formatNumber(value: number | string): string {
    const number = Number(value);

    if (isNaN(number)) {
      return "0";
    }

    return this.numberFormatter.format(number);
  }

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
