import { translateCalendar } from "&app/@core/utils/translate-calendar";
import { Beneficiary } from "&app/agent-modules/models/commonDS";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { Component, Inject, OnInit } from "@angular/core";
import { FormBuilder, FormControl, Validators } from "@angular/forms";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
import { MatLegacyDialogRef as MatDialogRef } from "@angular/material/legacy-dialog";

@Component({
  selector: "app-quote-mngquote-buy-benfdtls-editpopup",
  templateUrl: "./quote-mngquote-buy-benfdtls-editpopup.component.html",
  styleUrls: ["./quote-mngquote-buy-benfdtls-editpopup.component.scss"],
})
export class QuoteMngquoteBuyBenfdtlsEditpopupComponent implements OnInit {
  productcode: string;
  mail = "";
  artblBenificiary: Beneficiary[] = [];
  firstname = "";
  lastname = "";

  hideRequired = true;

  FGEditBeneficiary = this.formBuilder.group({
    firstnameFormControl: new FormControl("", [Validators.required]),
    lastnameFormControl: new FormControl("", [Validators.required]),
    genderFormControl: new FormControl("", [Validators.required]),
    dobFormControl: new FormControl("", [Validators.required]),
    relationFormControl: new FormControl("", [Validators.required]),
    beneficyFormControl: new FormControl("", [Validators.required]),
    emailFormControl: new FormControl("", [
      Validators.required,
      Validators.email,
    ]),
    phoneFormControl: new FormControl("", [
      Validators.required,
      Validators.pattern("[0-9]\\d{9}"),
    ]),
  });

  constructor(
    private formBuilder: FormBuilder,
    public dialogRef: MatDialogRef<unknown>,
    private quoteBuyServiceService: QuoteBuyServiceService,
    private dateAdapter: DateAdapter<Date>,
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    this.dateAdapter.setLocale("en-GB");
    translateCalendar(this._locale, this._adapter);
  }

  ngOnInit() {
    this.mail = this.quoteBuyServiceService.getemail();
    this.firstname = this.quoteBuyServiceService.getfirstname();
    this.lastname = this.quoteBuyServiceService.getlastname();
    this.artblBenificiary = this.getArbenificiarylife();

    if (this.artblBenificiary !== null) {
      this.artblBenificiary.forEach((element) => {
        if (
          element.lastname == this.lastname &&
          element.firstname == this.firstname
        ) {
          this.FGEditBeneficiary.patchValue({
            firstnameFormControl: element.firstname,
            lastnameFormControl: element.lastname,
            genderFormControl: element.gender,
            dobFormControl: element.birthdate,
            relationFormControl: element.relationshipCode,
            beneficyFormControl: element.percentageOfDistribution.toString(),
            emailFormControl: element.email,
            phoneFormControl: element.phone,
          });
        }
      });
    }
  }

  getArbenificiarylife() {
    try {
      return JSON.parse(sessionStorage.getItem("arbenificiarylife") || "");
    } catch (error) {
      return null;
    }
  }

  btnUpdate() {
    this.artblBenificiary = this.getArbenificiarylife();

    this.artblBenificiary.forEach((element) => {
      if (
        element.lastname == this.lastname &&
        element.firstname == this.firstname
      ) {
        element.firstname = this.FGEditBeneficiary.value.firstnameFormControl;
        element.lastname = this.FGEditBeneficiary.value.lastnameFormControl;
        element.gender = this.FGEditBeneficiary.value.genderFormControl;
        element.birthdate = this.FGEditBeneficiary.value.dobFormControl;
        element.relationshipCode =
          this.FGEditBeneficiary.value.relationFormControl;
        element.percentageOfDistribution = Number(
          this.FGEditBeneficiary.value.beneficyFormControl,
        );
        element.email = this.FGEditBeneficiary.value.emailFormControl;
        element.phone = this.FGEditBeneficiary.value.phoneFormControl;
      }
    });

    sessionStorage.setItem(
      "arbenificiarylife",
      JSON.stringify(this.artblBenificiary),
    );

    this.dialogRef.close(QuoteMngquoteBuyBenfdtlsEditpopupComponent);
  }

  btnCancel() {
    this.dialogRef.close(QuoteMngquoteBuyBenfdtlsEditpopupComponent);
  }
}
