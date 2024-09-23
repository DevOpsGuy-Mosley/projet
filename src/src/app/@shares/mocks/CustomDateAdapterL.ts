import { Injectable } from "@angular/core";
import { DateAdapter } from "@angular/material/core";

@Injectable()
export class CustomDateAdapter extends DateAdapter<Date> {
  override getYear(date: Date): number {
    throw new Error("Method not implemented.");
  }
  override getMonth(date: Date): number {
    throw new Error("Method not implemented.");
  }
  override getDate(date: Date): number {
    throw new Error("Method not implemented.");
  }
  override getDayOfWeek(date: Date): number {
    throw new Error("Method not implemented.");
  }
  override getMonthNames(style: "long" | "short" | "narrow"): string[] {
    throw new Error("Method not implemented.");
  }
  override getDateNames(): string[] {
    throw new Error("Method not implemented.");
  }
  override getDayOfWeekNames(style: "long" | "short" | "narrow"): string[] {
    throw new Error("Method not implemented.");
  }
  override getYearName(date: Date): string {
    throw new Error("Method not implemented.");
  }
  override getFirstDayOfWeek(): number {
    throw new Error("Method not implemented.");
  }
  override getNumDaysInMonth(date: Date): number {
    throw new Error("Method not implemented.");
  }
  override clone(date: Date): Date {
    throw new Error("Method not implemented.");
  }
  override createDate(year: number, month: number, date: number): Date {
    throw new Error("Method not implemented.");
  }
  override today(): Date {
    throw new Error("Method not implemented.");
  }
  override parse(value: any, parseFormat: any): Date {
    throw new Error("Method not implemented.");
  }
  override format(date: Date, displayFormat: any): string {
    throw new Error("Method not implemented.");
  }
  override addCalendarYears(date: Date, years: number): Date {
    throw new Error("Method not implemented.");
  }
  override addCalendarMonths(date: Date, months: number): Date {
    throw new Error("Method not implemented.");
  }
  override addCalendarDays(date: Date, days: number): Date {
    throw new Error("Method not implemented.");
  }
  override toIso8601(date: Date): string {
    throw new Error("Method not implemented.");
  }
  override isValid(date: Date): boolean {
    throw new Error("Method not implemented.");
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
    return null; // Return a sensible default or handle as required
  }

  // Implement other required methods
  override deserialize(value: any): Date | null {
    // Implement your deserialization logic
    return value ? new Date(value) : null;
  }
  // Add other required methods...
}
