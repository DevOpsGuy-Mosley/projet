import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-policy-mngpolicy-viewprotecta-subs',
  templateUrl: './policy-mngpolicy-viewprotecta-subs.component.html',
  styleUrls: ['./policy-mngpolicy-viewprotecta-subs.component.scss']
})
export class PolicyMngpolicyViewprotectaSubsComponent implements OnInit {

  hideRequired: boolean = true;
  lastname:boolean=true;
  firstname:boolean=true;
  dob:boolean=true;
  placebirth:boolean=true;
  sex:boolean=true;
  idnature:boolean=true;
  idnum:boolean=true;
  phone:boolean=true;
  email:boolean=true;
  geoaddress:boolean=true;
  postaddress:boolean=true;
  matrimonialstatus:boolean=true;
  profession:boolean=true;
  structure:boolean=true;
  bankname:boolean=true;
  agency:boolean=true;
  bankaccid:boolean=true;
  gender:string='';
  idcardnature:string='';
  matrimonialstatusvalue:string='';
  dobmodify:boolean=false;


 fGViewProtectaSubscriber = this.formBuilder.group({
    txtLastName: new FormControl(''),
    txtFirstName: new FormControl(''),
    dateDob: new FormControl(''),
    txtPlaceofBirth: new FormControl(''),
    ddnSex: new FormControl(''),
    ddnIdnature: new FormControl(''),
    txtIdNumber: new FormControl(''),
    phnPhone: new FormControl('', [Validators.pattern(("[0-9]\\d{9}"))]),
    mailEmail: new FormControl('', [Validators.email,]),
    txtGeoAddress: new FormControl(''),
    txtPostalAddress: new FormControl(''),
    ddnMatrimonial: new FormControl(''),
    txtProfession: new FormControl(''),
    txtStructure: new FormControl(''),
    txtBankName: new FormControl(''),
    txtAgency: new FormControl(''),
    txtBankaccid: new FormControl('', [Validators.pattern(("[0-9]\\d{23}"))]),

  });


  constructor(private formBuilder: FormBuilder) { }

  ngOnInit(): void {
  }

  btnModifyLastName(data:boolean) {
    this.lastname=!data;
  }

  btnModifyFirstName(name:boolean){
    this.firstname=!name;
  }

  btnModifyDob(){

    this.dobmodify=true;
  }

  btnModifyPlaceBirth(place:boolean){
    this.placebirth=!place;
  }

  btnModifyIdNum(id:boolean){
    this.idnum=!id;
  }

  btnModifyPhone(phone:boolean){
    this.phone=!phone;
  }

  btnModifyEmail(mail:boolean){
    this.email=!mail;
  }

  btnModifyGeoAddress(address:boolean){
    this.geoaddress=!address;
  }

  btnModifyPostAddress(postaddress:boolean){
    this.postaddress=!postaddress;
  }

  btnModifyProfession(profession:boolean){
    this.profession=!profession;
  }

  btnModifyStructure(structure:boolean){
    this.structure=!structure;
  }

  btnModifyAgency(agency:boolean){
    this.agency=!agency;
  }


  btnModifyBankAccId(bankaccid:boolean){
    this.bankaccid=!bankaccid;
  }

  btnModifySex(sex:boolean){
    this.sex=!sex;
  }


  btnModifyIDCardNature(idnature:boolean){
    this.idnature=!idnature;
  }

  btnModifyMatrimonialStatus(matrimonialstatus:boolean){
    this.matrimonialstatus=!matrimonialstatus;
  }

  btnModifyBank(bankname:boolean){
    this.bankname=!bankname;
  }

  fnSubscriberInfo(){

  }
}
