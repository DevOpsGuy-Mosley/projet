import { Component } from "@angular/core";
import { FormBuilder, FormControl } from "@angular/forms";
import { MatDialogRef } from "@angular/material/dialog";

@Component({
  selector: "app-cstmzone-cstmqueries-viewedit",
  templateUrl: "./cstmzone-cstmqueries-viewedit.component.html",
  styleUrls: ["./cstmzone-cstmqueries-viewedit.component.scss"],
})
export class CstmzoneCstmqueriesVieweditComponent {
  hideRequired = "true";

  myFormEditViewQuery = this.formBuilder.group({
    firstnameFormControl: new FormControl({ value: "", disabled: true }),
    lastnameFormControl: new FormControl({ value: "", disabled: true }),
    phoneFormControl: new FormControl({ value: "", disabled: true }),
    mailFormControl: new FormControl({ value: "", disabled: true }),
    policynoFormControl: new FormControl({ value: "", disabled: true }),
    queryFormControl: new FormControl({ value: "", disabled: true }),
    contractNo: new FormControl({ value: "", disabled: true }),
    stats: new FormControl({ value: "", disabled: true }),
  });

  constructor(
    public dialogRef: MatDialogRef<unknown>,
    private formBuilder: FormBuilder,
  ) {}
}
