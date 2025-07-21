import { translateCalendar } from "&app/@core/utils/translate-calendar";
import { Beneficiary } from "&app/agent-modules/models/commonDS";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { Component, Inject, OnInit } from "@angular/core";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
import { MatDialogRef } from "@angular/material/dialog";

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

  formFGEditBeneficiary: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    public dialogRef: MatDialogRef<unknown>,
    private quoteBuyServiceService: QuoteBuyServiceService,
    private dateAdapter: DateAdapter<Date>,
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    this.handleFGEditBeneficiary();
    this.dateAdapter.setLocale("en-GB");
    translateCalendar(this._locale, this._adapter);
  }

  ngOnInit() {
    this.mail = this.quoteBuyServiceService.getemail();
    this.firstname = this.quoteBuyServiceService.getfirstname();
    this.lastname = this.quoteBuyServiceService.getlastname();
    this.artblBenificiary = this.getArbenificiarylife();

    if (this.artblBenificiary !== null) {
      this.artblBenificiary?.forEach((element) => {
        if (
          element.lastname == this.lastname &&
          element.firstname == this.firstname
        ) {
          this.formFGEditBeneficiary.patchValue({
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
      console.log(error);
      return undefined;
    }
  }

  btnUpdate() {
    this.artblBenificiary = this.getArbenificiarylife();

    this.artblBenificiary.forEach((element) => {
      if (
        element.lastname == this.lastname &&
        element.firstname == this.firstname
      ) {
        element.firstname =
          this.formFGEditBeneficiary.value.firstnameFormControl;
        element.lastname = this.formFGEditBeneficiary.value.lastnameFormControl;
        element.gender = this.formFGEditBeneficiary.value.genderFormControl;
        element.birthdate = this.formFGEditBeneficiary.value.dobFormControl;
        element.relationshipCode =
          this.formFGEditBeneficiary.value.relationFormControl;
        element.percentageOfDistribution = Number(
          this.formFGEditBeneficiary.value.beneficyFormControl,
        );
        element.email = this.formFGEditBeneficiary.value.emailFormControl;
        element.phone = this.formFGEditBeneficiary.value.phoneFormControl;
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

  handleFGEditBeneficiary() {
    this.formFGEditBeneficiary = this.formBuilder.group({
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
  }
}
