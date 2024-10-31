import { translateCalendar } from "&app/@core/utils/translate-calendar";
import { Component, Inject } from "@angular/core";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";

@Component({
  selector: "app-puntualpay-paysummary",
  templateUrl: "./puntualpay-paysummary.component.html",
  styleUrls: ["./puntualpay-paysummary.component.scss"],
})
export class PuntualpayPaysummaryComponent {
  hideRequired = true;
  minDate: Date;

  fGpaySummary: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    translateCalendar(this._locale, this._adapter);
  }

  handlefGpaySummary() {
    this.fGpaySummary = this.formBuilder.group({
      txtOfferName: new FormControl({ value: "", disabled: true }),
      numAmount: new FormControl({ value: "", disabled: true }),
      numMembershipfee: new FormControl({ value: "", disabled: true }),
      numOperatorfee: new FormControl({ value: "", disabled: true }),
      numTotalpayAmount: new FormControl({ value: "", disabled: true }),
      ddnPayMethod: new FormControl("", [Validators.required]),
      numPhoneNo: new FormControl("", [Validators.required]),
    });
  }
}
