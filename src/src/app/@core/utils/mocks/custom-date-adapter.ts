import { Injectable } from "@angular/core";
import { DateAdapter } from "@angular/material/core";

@Injectable()
export class CustomDateAdapter extends DateAdapter<Date> {
  override getYear(date: Date): number {
    console.log(date);
    throw new Error("Method not implemented.");
  }
  override getMonth(date: Date): number {
    console.log(date);
    throw new Error("Method not implemented.");
  }
  override getDate(date: Date): number {
    console.log(date);
    throw new Error("Method not implemented.");
  }
  override getDayOfWeek(date: Date): number {
    console.log(date);
    throw new Error("Method not implemented.");
  }
  override getMonthNames(style: "long" | "short" | "narrow"): string[] {
    console.log(style);
    throw new Error("Method not implemented.");
  }
  override getDateNames(): string[] {
    throw new Error("Method not implemented.");
  }
  override getDayOfWeekNames(style: "long" | "short" | "narrow"): string[] {
    console.log(style);
    throw new Error("Method not implemented.");
  }
  override getYearName(date: Date): string {
    console.log(date);
    throw new Error("Method not implemented.");
  }
  override getFirstDayOfWeek(): number {
    throw new Error("Method not implemented.");
  }
  override getNumDaysInMonth(date: Date): number {
    console.log(date);
    throw new Error("Method not implemented.");
  }
  override clone(date: Date): Date {
    console.log(date);
    throw new Error("Method not implemented.");
  }
  override createDate(year: number, month: number, date: number): Date {
    console.log(date);
    console.log(month);
    console.log(year);
    throw new Error("Method not implemented.");
  }
  override today(): Date {
    throw new Error("Method not implemented.");
  }

  override addCalendarYears(date: Date, years: number): Date {
    console.log(date);
    console.log(years);
    throw new Error("Method not implemented.");
  }
  override addCalendarMonths(date: Date, months: number): Date {
    console.log(date);
    console.log(months);
    throw new Error("Method not implemented.");
  }
  override addCalendarDays(date: Date, days: number): Date {
    console.log(date);
    console.log(days);
    throw new Error("Method not implemented.");
  }

  override isValid(date: Date): boolean {
    // Example validation logic (you can adjust this based on your needs)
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

  // Implement the required methods

  // Implement other methods like parse, format, etc.
  parse(value: any): Date | null {
    // Custom parsing logic
    return value ? new Date(value) : null;
  }

  format(date: Date, displayFormat: string): string {
    // Custom formatting logic
    console.log(displayFormat);
    return date ? date.toLocaleDateString() : "";
  }

  // Additional methods required by DateAdapter
}
