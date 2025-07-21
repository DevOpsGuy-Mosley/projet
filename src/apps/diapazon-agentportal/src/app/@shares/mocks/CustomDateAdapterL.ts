import { Injectable } from "@angular/core";
import { DateAdapter } from "@angular/material/core";

@Injectable()
export class CustomDateAdapter extends DateAdapter<Date> {
  getYear(date: Date): number {
    return date.getFullYear();
  }
  getMonth(date: Date): number {
    return date.getMonth();
  }

  // Implement all abstract methods required by DateAdapter
  override today(): Date {
    return new Date(); // Return the current date
  }

  // Override other required methods here

  override addCalendarDays(date: Date, days: number): Date {
    const newDate = new Date(date);
    newDate.setDate(date.getDate() + days);
    return newDate;
  }

  getDate(date: Date): number {
    return date.getDate();
  }

  override addCalendarYears(date: Date, years: number): Date {
    const newDate = new Date(date);
    newDate.setFullYear(date.getFullYear() + years);
    return newDate;
  }

  override getMonthNames(style: "long" | "short" | "narrow"): string[] {
    // Customize based on locale or other requirements
    console.log("style", style);
    return [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];
  }

  override getYearName(date: Date): string {
    return date.getFullYear().toString();
  }

  override getDateNames(): string[] {
    return Array.from({ length: 31 }, (_, i) => (i + 1).toString());
  }

  override clone(date: Date): Date {
    return new Date(date.getTime());
  }
  override getDayOfWeek(date: Date): number {
    console.log(date);
    throw new Error("Method not implemented.");
  }

  override getDayOfWeekNames(style: "long" | "short" | "narrow"): string[] {
    console.log(style);
    throw new Error("Method not implemented.");
  }

  override getFirstDayOfWeek(): number {
    throw new Error("Method not implemented.");
  }
  override getNumDaysInMonth(date: Date): number {
    console.log(date);
    throw new Error("Method not implemented.");
  }

  override createDate(year: number, month: number, date: number): Date {
    console.log(year);
    console.log(month);
    console.log(date);
    throw new Error("Method not implemented.");
  }

  override parse(value: any, parseFormat: any): Date {
    console.log(value);
    console.log(parseFormat);
    throw new Error("Method not implemented.");
  }

  override addCalendarMonths(date: Date, months: number): Date {
    console.log(date);
    console.log(months);
    throw new Error("Method not implemented.");
  }

  isValid(date: Date): boolean {
    return date instanceof Date && !isNaN(date.getTime());
  }

  isDateInstance(obj: any): obj is Date {
    return obj instanceof Date; // Correctly check if the object is a Date instance
  }

  // Implement required methods like getYear, getMonth, etc.
  // Example:
  override getValidDateOrNull(date: any): Date | null {
    return this.isDateInstance(date) ? date : null; // Use isDateInstance
  }

  // eslint-disable-next-line @typescript-eslint/adjacent-overload-signatures

  invalid(): Date | null {
    return undefined; // Return a sensible default or handle as required
  }

  // Implement other required methods
  override deserialize(value: any): Date | null {
    // Implement your deserialization logic
    return value ? new Date(value) : null;
  }
  // Add other required methods...

  toIso8601(date: Date): string {
    if (!date) {
      throw Error("Invalid date object");
    }

    return date.toISOString(); // Converts the date object to ISO 8601 string
  }

  override format(date: Date, displayFormat: any): string {
    if (!date) return "";

    const day = this._to2digit(date.getDate());
    const month = this._to2digit(date.getMonth() + 1); // Month is zero-based
    const year = date.getFullYear();

    if (displayFormat === "input") {
      // Customize this format as per your app's needs
      return `${day}/${month}/${year}`;
    } else {
      // Default header display for the calendar
      return `${month}/${year}`;
    }
  }

  private _to2digit(n: number): string {
    return ("00" + n).slice(-2);
  }
}
