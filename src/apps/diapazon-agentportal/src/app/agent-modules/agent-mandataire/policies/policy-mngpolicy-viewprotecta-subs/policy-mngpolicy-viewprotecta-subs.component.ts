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
  selector: "app-policy-mngpolicy-viewprotecta-subs",
  templateUrl: "./policy-mngpolicy-viewprotecta-subs.component.html",
  styleUrls: ["./policy-mngpolicy-viewprotecta-subs.component.scss"],
})
export class PolicyMngpolicyViewprotectaSubsComponent {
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
  gender = "";
  idcardnature = "";
  matrimonialstatusvalue = "";
  dobmodify = false;

  fGViewProtectaSubscriber: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    this.handlefGViewProtectaSubscriber();
    translateCalendar(this._locale, this._adapter);
  }

  btnModifyLastName(data: boolean) {
    this.lastname = !data;
  }

  btnModifyFirstName(name: boolean) {
    this.firstname = !name;
  }

  btnModifyDob() {
    this.dobmodify = true;
  }

  btnModifyPlaceBirth(place: boolean) {
    this.placebirth = !place;
  }

  btnModifyIdNum(id: boolean) {
    this.idnum = !id;
  }

  btnModifyPhone(phone: boolean) {
    this.phone = !phone;
  }

  btnModifyEmail(mail: boolean) {
    this.email = !mail;
  }

  btnModifyGeoAddress(address: boolean) {
    this.geoaddress = !address;
  }

  btnModifyPostAddress(postaddress: boolean) {
    this.postaddress = !postaddress;
  }

  btnModifyProfession(profession: boolean) {
    this.profession = !profession;
  }

  btnModifyStructure(structure: boolean) {
    this.structure = !structure;
  }

  btnModifyAgency(agency: boolean) {
    this.agency = !agency;
  }

  btnModifyBankAccId(bankaccid: boolean) {
    this.bankaccid = !bankaccid;
  }

  btnModifySex(sex: boolean) {
    this.sex = !sex;
  }

  btnModifyIDCardNature(idnature: boolean) {
    this.idnature = !idnature;
  }

  btnModifyMatrimonialStatus(matrimonialstatus: boolean) {
    this.matrimonialstatus = !matrimonialstatus;
  }

  btnModifyBank(bankname: boolean) {
    this.bankname = !bankname;
  }

  handlefGViewProtectaSubscriber() {
    this.fGViewProtectaSubscriber = this.formBuilder.group({
      txtLastName: new FormControl(""),
      txtFirstName: new FormControl(""),
      dateDob: new FormControl(""),
      txtPlaceofBirth: new FormControl(""),
      ddnSex: new FormControl(""),
      ddnIdnature: new FormControl(""),
      txtIdNumber: new FormControl(""),
      phnPhone: new FormControl("", [Validators.pattern("[0-9]\\d{9}")]),
      mailEmail: new FormControl("", [Validators.email]),
      txtGeoAddress: new FormControl(""),
      txtPostalAddress: new FormControl(""),
      ddnMatrimonial: new FormControl(""),
      txtProfession: new FormControl(""),
      txtStructure: new FormControl(""),
      txtBankName: new FormControl(""),
      txtAgency: new FormControl(""),
      txtBankaccid: new FormControl("", [Validators.pattern("[0-9]\\d{23}")]),
    });
  }
}
