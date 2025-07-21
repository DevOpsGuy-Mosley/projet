import { Component, Input, OnInit } from "@angular/core";
import { FormGroup } from "@angular/forms";

@Component({
  selector: "app-subscriber-info-forms",
  templateUrl: "./subscriber-info-forms.component.html",
  styleUrls: ["./subscriber-info-forms.component.scss"],
})
export class SubscriberInfoFormsComponent implements OnInit {
  @Input() managerViewMotoSteperForms: FormGroup;

  hideRequired = true;
  lastname = true;
  firstname = true;
  dob = true;
  placebirth = true;
  sex = true;
  idnature = true;
  idnum = true;
  phone = true;
  email = true;
  geoaddress = true;
  postaddress = true;
  matrimonialstatus = true;
  profession = true;
  structure = true;
  bankname = true;
  agency = true;
  bankaccid = true;

  dobmodify = false;

  constructor() {}

  ngOnInit() {}

  btnModifyLastName(value: boolean) {
    console.log(value);
  }

  btnModifyFirstName(value: boolean) {
    console.log(value);
  }

  btnModifyDob() {}
  btnModifySex(value: boolean) {
    console.log(value);
  }
  btnModifyIDCardNature(value: boolean) {
    console.log(value);
  }
  btnModifyIdNum(value: boolean) {
    console.log(value);
  }
  btnModifyPhone(value: boolean) {
    console.log(value);
  }
  btnModifyEmail(value: boolean) {
    console.log(value);
  }
  btnModifyGeoAddress(value: boolean) {
    console.log(value);
  }

  btnModifyMatrimonialStatus(value: boolean) {
    console.log(value);
  }
  btnModifyProfession(value: boolean) {
    console.log(value);
  }
  btnModifyStructure(value: boolean) {
    console.log(value);
  }
  btnModifyBank(value: boolean) {
    console.log(value);
  }
  btnModifyAgency(value: boolean) {
    console.log(value);
  }
  btnModifyBankAccId(value: boolean) {
    console.log(value);
  }
}
