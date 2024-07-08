import { translateCalendar } from "&app/@core/utils/translate-calendar";
import { DatePipe } from "@angular/common";
import { Component, Inject, Input } from "@angular/core";
import { FormGroup } from "@angular/forms";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";

@Component({
  selector: "app-quote-mngquote-buy-protecta-continfo",
  templateUrl: "./quote-mngquote-buy-protecta-continfo.component.html",
  styleUrls: ["./quote-mngquote-buy-protecta-continfo.component.scss"],
})
export class QuoteMngquoteBuyProtectaContinfoComponent {
  effectiveDate: string;
  dueDate: string;

  @Input() quoteManagerSteperForms: FormGroup;

  constructor(
    private datepipe: DatePipe,
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    translateCalendar(this._locale, this._adapter);
  }

  dueDateSelection(effectiveDate: string) {
    this.effectiveDate = effectiveDate;
    const [day, month, year] = this.effectiveDate.split("/");
    const date = new Date(+year + 1, +month - 1, +day - 1);
    this.dueDate = this.datepipe.transform(date, "yyyy-MM-dd") || "";
    sessionStorage.setItem("effdate", this.effectiveDate);
    sessionStorage.setItem("duedate", this.dueDate);
  }

  onSubmitContratInfo() {
    this.quoteManagerSteperForms?.get("contractInfoForms")?.patchValue({
      ddnDueDate: this.dueDate,
    });
  }
}
