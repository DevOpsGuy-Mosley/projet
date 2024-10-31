import { Component, Inject } from "@angular/core";
import { FormBuilder, FormControl, FormGroup } from "@angular/forms";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";

@Component({
  selector: "app-claim-mngclaim-initactive-person",
  templateUrl: "./claim-mngclaim-initactive-person.component.html",
  styleUrls: ["./claim-mngclaim-initactive-person.component.scss"],
})
export class ClaimMngclaimInitactivePersonComponent {
  hideRequired = true;

  myFormClaimInitClaimActivePerson: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    this.handleFormClaimInitClaimActivePerson();
  }

  handleFormClaimInitClaimActivePerson() {
    this.myFormClaimInitClaimActivePerson = this.formBuilder.group({
      lastnameFormControl: new FormControl(""),
      firstnameFormControl: new FormControl(""),
      nameFormControl: new FormControl(""),
      ageFormControl: new FormControl(""),
      licensenumFormControl: new FormControl(""),
      placeFormControl: new FormControl(""),
      dateFormControl: new FormControl(""),
      categoryFormControl: new FormControl(""),
      addressFormControl: new FormControl(""),
    });
  }
}
