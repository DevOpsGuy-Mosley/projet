import { Component, Inject } from "@angular/core";
import { FormBuilder, FormControl } from "@angular/forms";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { ClaimMngclaimInitactiveAccdntAddinjuredComponent } from "../claim-mngclaim-initactive-accdnt-addinjured/claim-mngclaim-initactive-accdnt-addinjured.component";
import { ClaimMngclaimInitactiveAccdntAddphotosComponent } from "../claim-mngclaim-initactive-accdnt-addphotos/claim-mngclaim-initactive-accdnt-addphotos.component";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
import { translateCalendar } from "&app/@core/utils/translate-calendar";

@Component({
  selector: "app-claim-mngclaim-initactive-accdnt",
  templateUrl: "./claim-mngclaim-initactive-accdnt.component.html",
  styleUrls: ["./claim-mngclaim-initactive-accdnt.component.scss"],
})
export class ClaimMngclaimInitactiveAccdntComponent {
  hideRequired = true;

  myFormClaimInitClaimActiveAccident = this.formBuilder.group({
    contractnumFormControl: new FormControl(""),
    productnameFormControl: new FormControl(""),
    regFormControl: new FormControl(""),
    vehiclebrandFormControl: new FormControl(""),
  });

  constructor(
    private formBuilder: FormBuilder,
    private dialog: MatDialog,
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    translateCalendar(this._locale, this._adapter);
  }

  onAddInjured() {
    this.dialog.open(ClaimMngclaimInitactiveAccdntAddinjuredComponent);
  }

  onAddPhotos() {
    this.dialog.open(ClaimMngclaimInitactiveAccdntAddphotosComponent);
  }
}
