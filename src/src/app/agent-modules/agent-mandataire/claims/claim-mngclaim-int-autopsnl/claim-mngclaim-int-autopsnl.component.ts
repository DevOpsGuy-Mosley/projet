import { translateCalendar } from "&app/@core/utils/translate-calendar";
import {
  BasicAutoClaimInfo,
  SubmitAutoClaimInfo,
  SubmitClaimInfoResp,
} from "&app/agent-modules/models/InfoServiceDS";
import { DatePipe } from "@angular/common";
import { Component, EventEmitter, Inject, OnInit, Output } from "@angular/core";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";

@Component({
  selector: "app-claim-mngclaim-int-autopsnl",
  templateUrl: "./claim-mngclaim-int-autopsnl.component.html",
  styleUrls: ["./claim-mngclaim-int-autopsnl.component.scss"],
})
export class ClaimMngclaimIntAutopsnlComponent implements OnInit {
  @Output()
  inputChanged: EventEmitter<boolean> = new EventEmitter<boolean>();

  basicAutoClaimInfo: BasicAutoClaimInfo = {
    registration: "",
    age: "",
    vehiclebrand: "",
    formula: "",
    licensenumber: "",
    conductName: "",
    category: "",
    addressResidence: "",
    typeAccident: "",
    date: "",
    time: "",
    location: "",
    circumstances: "",
    visibledamage: "",
    anyoneElseInjured: false,
    nameAddressInjuredlist: [],
    firstName: "",
    lastName: "",
    reasonforClaim: "",
    agency: "",
    dateIAD: "",
    bankAccountNumber: "",
  };

  submitAutoClaimInfo: SubmitAutoClaimInfo = {
    customerID: 0,
    customerEmailID: "",
    customerComments: "",
    policyNo: "",
    policyProductName: "",
    relationType: 0,
    claimType: 9,
    productName: 4,
    sLACategory: 0,
    files: [],
    basicClaimInfo: this.basicAutoClaimInfo,
  };

  submitClaimInfoResp: SubmitClaimInfoResp;

  hideRequired = true;

  myFormClaimInitClaimActivePerson: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private datepipe: DatePipe,
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    this.handleFormClaimInitClaimActivePerson();
    translateCalendar(this._locale, this._adapter);
  }

  ngOnInit(): void {
    this.myFormClaimInitClaimActivePerson
      .get("lastnameFormControl")
      ?.setValidators([Validators.required]);
    this.myFormClaimInitClaimActivePerson
      .get("firstnameFormControl")
      ?.setValidators([Validators.required]);
    this.myFormClaimInitClaimActivePerson
      .get("nameFormControl")
      ?.setValidators([Validators.required]);
    this.myFormClaimInitClaimActivePerson
      .get("ageFormControl")
      ?.setValidators([Validators.required]);
    this.myFormClaimInitClaimActivePerson
      .get("licensenumFormControl")
      ?.setValidators([Validators.required]);
    this.myFormClaimInitClaimActivePerson
      .get("placeFormControl")
      ?.setValidators([Validators.required]);
    this.myFormClaimInitClaimActivePerson
      .get("dateFormControl")
      ?.setValidators([Validators.required]);
    this.myFormClaimInitClaimActivePerson
      .get("categoryFormControl")
      ?.setValidators([Validators.required]);
    this.myFormClaimInitClaimActivePerson.updateValueAndValidity();

    this.myFormClaimInitClaimActivePerson.patchValue({
      lastnameFormControl: sessionStorage.getItem("lstnam") || "",
      firstnameFormControl: sessionStorage.getItem("fstnam") || "",
    });
  }

  onSubmitPersonalInfo() {
    if (this.myFormClaimInitClaimActivePerson.valid) {
      // this.submitAutoClaimInfo.customerEmailID= sessionStorage.getItem('getquotecustomeremail') || '';
      this.submitAutoClaimInfo.basicClaimInfo.lastName =
        this.myFormClaimInitClaimActivePerson.value.lastnameFormControl;
      this.submitAutoClaimInfo.basicClaimInfo.firstName =
        this.myFormClaimInitClaimActivePerson.value.firstnameFormControl;
      this.submitAutoClaimInfo.basicClaimInfo.conductName =
        this.myFormClaimInitClaimActivePerson.value.nameFormControl;
      this.submitAutoClaimInfo.basicClaimInfo.age =
        this.myFormClaimInitClaimActivePerson.value.ageFormControl;
      this.submitAutoClaimInfo.basicClaimInfo.licensenumber =
        this.myFormClaimInitClaimActivePerson.value.licensenumFormControl;
      this.submitAutoClaimInfo.basicClaimInfo.location =
        this.myFormClaimInitClaimActivePerson.value.placeFormControl;
      this.submitAutoClaimInfo.basicClaimInfo.date =
        this.myFormClaimInitClaimActivePerson.value.dateFormControl;
      this.submitAutoClaimInfo.basicClaimInfo.category =
        this.myFormClaimInitClaimActivePerson.value.categoryFormControl;

      const date = this.myFormClaimInitClaimActivePerson.value.dateFormControl;
      this.submitAutoClaimInfo.basicClaimInfo.date =
        this.datepipe.transform(date, "yyyy-MM-dd") || "";
    }

    sessionStorage.setItem(
      "PersonalInfo",
      JSON.stringify(this.submitAutoClaimInfo),
    );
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
    });
  }
}
