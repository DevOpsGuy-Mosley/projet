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

  btnModifyLastName(value: boolean) {}

  btnModifyFirstName(value: boolean) {}

  btnModifyDob() {}
  btnModifySex(value: boolean) {}
  btnModifyIDCardNature(value: boolean) {}
  btnModifyIdNum(value: boolean) {}
  btnModifyPhone(value: boolean) {}
  btnModifyEmail(value: boolean) {}
  btnModifyGeoAddress(value: boolean) {}

  btnModifyMatrimonialStatus(value: boolean) {}
  btnModifyProfession(value: boolean) {}
  btnModifyStructure(value: boolean) {}
  btnModifyBank(value: boolean) {}
  btnModifyAgency(value: boolean) {}
  btnModifyBankAccId(value: boolean) {}
}
