import { translateCalendar } from "&app/@core/utils/translate-calendar";
import { Component, Inject } from "@angular/core";
import { FormBuilder, FormControl, FormGroup } from "@angular/forms";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
import { MatDialogRef } from "@angular/material/dialog";

@Component({
  selector: "app-cstmzone-cstmqueries-viewedit",
  templateUrl: "./cstmzone-cstmqueries-viewedit.component.html",
  styleUrls: ["./cstmzone-cstmqueries-viewedit.component.scss"],
})
export class CstmzoneCstmqueriesVieweditComponent {
  hideRequired = "true";

  myFormEditViewQuery: FormGroup;

  constructor(
    public dialogRef: MatDialogRef<unknown>,
    private formBuilder: FormBuilder,
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    translateCalendar(this._locale, this._adapter);
    this.handleFormEditViewQuery();
  }

  handleFormEditViewQuery() {
    this.myFormEditViewQuery = this.formBuilder.group({
      firstnameFormControl: new FormControl({ value: "", disabled: true }),
      lastnameFormControl: new FormControl({ value: "", disabled: true }),
      phoneFormControl: new FormControl({ value: "", disabled: true }),
      mailFormControl: new FormControl({ value: "", disabled: true }),
      policynoFormControl: new FormControl({ value: "", disabled: true }),
      queryFormControl: new FormControl({ value: "", disabled: true }),
      contractNo: new FormControl({ value: "", disabled: true }),
      stats: new FormControl({ value: "", disabled: true }),
    });
  }
}
