import { translateCalendar } from "&app/@core/utils/translate-calendar";
import { Component, Inject, Input } from "@angular/core";
import { FormGroup } from "@angular/forms";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";

@Component({
  selector: "app-quote-mngquote-buy-auto-ownerinfo",
  templateUrl: "./quote-mngquote-buy-auto-ownerinfo.component.html",
  styleUrls: ["./quote-mngquote-buy-auto-ownerinfo.component.scss"],
})
export class QuoteMngquoteBuyAutoOwnerinfoComponent {
  hideRequired = true;

  @Input() quoteAutoSteperForms: FormGroup;

  constructor(
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    translateCalendar(this._locale, this._adapter);
  }
}
