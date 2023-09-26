import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';

import { PolicyMngpolicyViewlifesubsMdfyBankComponent } from '../policy-mngpolicy-viewlifesubs-mdfy-bank/policy-mngpolicy-viewlifesubs-mdfy-bank.component';
import { PolicyMngpolicyViewlifesubsMdfyGenderComponent } from '../policy-mngpolicy-viewlifesubs-mdfy-gender/policy-mngpolicy-viewlifesubs-mdfy-gender.component';
import { PolicyMngpolicyViewlifesubsMdfyIdcardnatureComponent } from '../policy-mngpolicy-viewlifesubs-mdfy-idcardnature/policy-mngpolicy-viewlifesubs-mdfy-idcardnature.component';
import { PolicyMngpolicyViewlifesubsMdfyMatrimonialstatusComponent } from '../policy-mngpolicy-viewlifesubs-mdfy-matrimonialstatus/policy-mngpolicy-viewlifesubs-mdfy-matrimonialstatus.component';
import { ProfilePolicyResp } from '&app/agent-modules/models/AgentPoliciesDS';
import { EditContactChangeInfo, EditContractCustDtls, EditAutoContractRequestInfo } from '&app/agent-modules/models/PolicyUpate';
import { IDCardType, Gender } from '&app/agent-modules/models/commonDS';
import { AgentpoliciesServiceService } from '&app/agent-modules/services/agentpolicies-service.service';
import { PolicyUpdateServiceService } from '&app/agent-modules/services/policy-update-service.service';


@Component({
  selector: 'app-policy-mngpolicy-viewauto-subscriber',
  templateUrl: './policy-mngpolicy-viewauto-subscriber.component.html',
  styleUrls: ['./policy-mngpolicy-viewauto-subscriber.component.scss']
})
export class PolicyMngpolicyViewautoSubscriberComponent implements OnInit {

  hideRequired: boolean = true;
  profilePolicyResp:ProfilePolicyResp;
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

  subscriberInfo:EditContactChangeInfo[]=[];
  editContractCustDtls:EditContractCustDtls={
    eMail: '',
    name: '',
    phoneNumber: ''
  }
  editAutoReq:EditAutoContractRequestInfo={
    custemerMail: '',
    customerDtls: this.editContractCustDtls,
    policyNo: '',
    productType: '',
    sLACategory: 0,
    files: [],
    subscriberChangeInfoList:this.subscriberInfo,
    vehicleChangeInfoList: [],
    contratDurationChangeInfo: []
  }

  fgSubscriberInfo = this.formBuilder.group({
    lastnameFormControl: new FormControl(''),
    firstnameFormControl: new FormControl(''),
    dobFormControl: new FormControl(''),
    sexFormControl: new FormControl(''),
    idnatureFormControl: new FormControl(''),
    idnumFormControl: new FormControl(''),
    phoneFormControl: new FormControl('',[Validators.required,Validators.pattern(("[0-9]\\d{9}"))]),
    emailFormControl: new FormControl('',[Validators.required,Validators.email,]),
    geoaddressFormControl: new FormControl(''),
    postaladdressFormControl: new FormControl(''),
    matrimonialFormControl: new FormControl(''),
    professionFormControl: new FormControl(''),
    structureFormControl: new FormControl(''),
    banknameFormControl: new FormControl(''),
    agencyFormControl: new FormControl(''),
    bankaccidFormControl: new FormControl('',[Validators.required,Validators.pattern(("[0-9]\\d{23}"))]),
  });

  dobmodify:boolean=false;

  constructor(public datepipe: DatePipe,private updateservice:PolicyUpdateServiceService,private formBuilder: FormBuilder,private dialog: MatDialog,private agentpoliciesservice: AgentpoliciesServiceService) { }

  ngOnInit(): void {
    this.profilePolicyResp = this.agentpoliciesservice.getCustomerPolicyDetails();
    console.log("hi",this.profilePolicyResp);


    if (this.profilePolicyResp.nonLifeMotorPolicies.subscriber != null) {
      let idcardtype: string = '';
      if (
        this.profilePolicyResp.nonLifeMotorPolicies.subscriber.idCardType ==
        IDCardType.CNI
      ) {
        idcardtype = 'CNI';
      } else if (
        this.profilePolicyResp.nonLifeMotorPolicies.subscriber.idCardType ==
        IDCardType.PASSPORT
      ) {
        idcardtype = 'PASSPORT';
      } else if (
        this.profilePolicyResp.nonLifeMotorPolicies.subscriber.idCardType ==
        IDCardType.PERMIS
      ) {
        idcardtype = 'PERMIS';
      } else if (
        this.profilePolicyResp.nonLifeMotorPolicies.subscriber.idCardType ==
        IDCardType.ATTESTATION
      ) {
        idcardtype = 'ATTESTATION';
      } else if (
        this.profilePolicyResp.nonLifeMotorPolicies.subscriber.idCardType ==
        IDCardType.NON_DEFINI
      ) {
        idcardtype = 'NON_DEFINI';
      }
      this.fgSubscriberInfo.patchValue({
      idnatureFormControl:idcardtype,
      idnumFormControl:this.profilePolicyResp.nonLifeMotorPolicies.subscriber.idCardNumber,
      phoneFormControl:this.profilePolicyResp.nonLifeMotorPolicies.subscriber.telephone,
      emailFormControl:this.profilePolicyResp.nonLifeMotorPolicies.subscriber.email,
      geoaddressFormControl:this.profilePolicyResp.nonLifeMotorPolicies.subscriber.address,
      matrimonialFormControl:this.profilePolicyResp.nonLifeMotorPolicies.subscriber.matrimonialStatus,
      professionFormControl:this.profilePolicyResp.nonLifeMotorPolicies.subscriber.profession,
      structureFormControl:this.profilePolicyResp.nonLifeMotorPolicies.subscriber.employer,
      banknameFormControl:this.profilePolicyResp.nonLifeMotorPolicies.bank.label,
      agencyFormControl:this.profilePolicyResp.nonLifeMotorPolicies.agent.nameagent,
      bankaccidFormControl:this.profilePolicyResp.nonLifeMotorPolicies.subscriber.rib
    })

    if(this.profilePolicyResp.nonLifeMotorPolicies.subscriber.profile != null){

      let gender: string = '';
    if (this.profilePolicyResp.nonLifeMotorPolicies.subscriber.profile.gender == Gender.Male) {
      gender = "Masculin";
    }
    else if (this.profilePolicyResp.nonLifeMotorPolicies.subscriber.profile.gender == Gender.Female) {
      gender = "Féminin";
    }


      if(this.profilePolicyResp.nonLifeMotorPolicies.profile.birthdate){
        this.fgSubscriberInfo.patchValue({
          dobFormControl: this.datepipe.transform(this.profilePolicyResp.nonLifeMotorPolicies.profile.birthdate, 'dd-MM-yyyy'),
        })
      }

    this.fgSubscriberInfo.patchValue({
      lastnameFormControl: this.profilePolicyResp.nonLifeMotorPolicies.subscriber.profile.lastname,
      firstnameFormControl:this.profilePolicyResp.nonLifeMotorPolicies.subscriber.profile.firstname,
      sexFormControl:gender,

    })
    }
    }


  }


  btnModifyLastName(data:boolean) {
    this.lastname=!data;

    if(this.subscriberInfo.some(x=>x.changeHead=='Last Name'))
    {
    }
    else{
      if(this.profilePolicyResp.nonLifeMotorPolicies.subscriber!=null){
        let editLastName:EditContactChangeInfo={
          changeHead: 'Last Name',
          oldValue: this.profilePolicyResp.nonLifeMotorPolicies.subscriber.profile.lastname,
          newValue: ''
        };
        this.subscriberInfo.push(editLastName);

      }
      else{
        let editLastName:EditContactChangeInfo={
          changeHead: 'Last Name',
          oldValue: '',
          newValue: ''
        };
        this.subscriberInfo.push(editLastName);
      }

    }

    this.fgSubscriberInfo.get('lastnameFormControl')?.valueChanges.subscribe(selectedValue => {
      this.subscriberInfo.forEach(x=>{
        if(x.changeHead=='Last Name'){
          x.newValue=selectedValue;
        }
      })
    })
  }

  btnModifyFirstName(name:boolean){
    this.firstname=!name;

    if(this.subscriberInfo.some(x=>x.changeHead=='First Name'))
    {
    }
    else{
      if(this.profilePolicyResp.nonLifeMotorPolicies.subscriber!=null){
        let editLastName:EditContactChangeInfo={
          changeHead: 'First Name',
          oldValue: this.profilePolicyResp.nonLifeMotorPolicies.subscriber.profile.firstname,
          newValue: ''
        };
        this.subscriberInfo.push(editLastName);

      }
      else{
        let editLastName:EditContactChangeInfo={
          changeHead: 'First Name',
          oldValue: '',
          newValue: ''
        };
        this.subscriberInfo.push(editLastName);
      }

    }

    this.fgSubscriberInfo.get('firstnameFormControl')?.valueChanges.subscribe(selectedValue => {
      this.subscriberInfo.forEach(x=>{
        if(x.changeHead=='First Name'){
          x.newValue=selectedValue;
        }
      })
    })

 }

 btnModifyDob(){
  this.dobmodify=true;


  if(this.subscriberInfo.some(x=>x.changeHead=='Date of Birth'))
  {
  }
  else{
    if(this.profilePolicyResp.nonLifeMotorPolicies.subscriber!=null){
      let editLastName:EditContactChangeInfo={
        changeHead: 'Date of Birth',
        oldValue: this.profilePolicyResp.nonLifeMotorPolicies.subscriber.profile.birthdate,
        newValue: ''
      };
      this.subscriberInfo.push(editLastName);

    }
    else{
      let editLastName:EditContactChangeInfo={
        changeHead: 'Date of Birth',
        oldValue: '',
        newValue: ''
      };
      this.subscriberInfo.push(editLastName);
    }

  }

  this.fgSubscriberInfo.get('dobFormControl')?.valueChanges.subscribe(selectedValue => {
    this.subscriberInfo.forEach(x=>{
      if(x.changeHead=='Date of Birth'){
        x.newValue=selectedValue;
      }
    })
  })

}




btnModifyIdNum(id:boolean){
  this.idnum=!id;

  if(this.subscriberInfo.some(x=>x.changeHead=='ID Number'))
  {
  }
  else{
    if(this.profilePolicyResp.nonLifeMotorPolicies.subscriber!=null){
      let editLastName:EditContactChangeInfo={
        changeHead: 'ID Number',
        oldValue: JSON.stringify(this.profilePolicyResp.nonLifeMotorPolicies.subscriber.id),
        newValue: ''
      };
      this.subscriberInfo.push(editLastName);

    }
    else{
      let editLastName:EditContactChangeInfo={
        changeHead: 'ID Number',
        oldValue: '',
        newValue: ''
      };
      this.subscriberInfo.push(editLastName);
    }

  }

  this.fgSubscriberInfo.get('idnumFormControl')?.valueChanges.subscribe(selectedValue => {
    this.subscriberInfo.forEach(x=>{
      if(x.changeHead=='ID Number'){
        x.newValue=selectedValue;
      }
    })
  })


}
btnModifyPhone(phone:boolean){
  this.phone=!phone;

  if(this.subscriberInfo.some(x=>x.changeHead=='Phone Number'))
  {
  }
  else{
    if(this.profilePolicyResp.nonLifeMotorPolicies.subscriber!=null){
      let editLastName:EditContactChangeInfo={
        changeHead: 'Phone Number',
        oldValue: this.profilePolicyResp.nonLifeMotorPolicies.subscriber.profile.phone,
        newValue: ''
      };
      this.subscriberInfo.push(editLastName);

    }
    else{
      let editLastName:EditContactChangeInfo={
        changeHead: 'Phone Number',
        oldValue: '',
        newValue: ''
      };
      this.subscriberInfo.push(editLastName);
    }

  }

  this.fgSubscriberInfo.get('phoneFormControl')?.valueChanges.subscribe(selectedValue => {
    this.subscriberInfo.forEach(x=>{
      if(x.changeHead=='Phone Number'){
        x.newValue=selectedValue;
      }
    })
  })

}


btnModifyEmail(mail:boolean){
  this.email=!mail;

  if(this.subscriberInfo.some(x=>x.changeHead=='E-mail address'))
  {
  }
  else{
    if(this.profilePolicyResp.nonLifeMotorPolicies.subscriber!=null){
      let editLastName:EditContactChangeInfo={
        changeHead: 'E-mail address',
        oldValue: this.profilePolicyResp.nonLifeMotorPolicies.subscriber.profile.email,
        newValue: ''
      };
      this.subscriberInfo.push(editLastName);

    }
    else{
      let editLastName:EditContactChangeInfo={
        changeHead: 'E-mail address',
        oldValue: '',
        newValue: ''
      };
      this.subscriberInfo.push(editLastName);
    }

  }

  this.fgSubscriberInfo.get('emailFormControl')?.valueChanges.subscribe(selectedValue => {
    this.subscriberInfo.forEach(x=>{
      if(x.changeHead=='E-mail address'){
        x.newValue=selectedValue;
      }
    })
  })

}

btnModifyGeoAddress(address:boolean){
  this.geoaddress=!address;


  if(this.subscriberInfo.some(x=>x.changeHead=='Geographical address'))
  {
  }
  else{
    if(this.profilePolicyResp.nonLifeMotorPolicies.subscriber!=null){
      let editLastName:EditContactChangeInfo={
        changeHead: 'Geographical address',
        oldValue: this.profilePolicyResp.nonLifeMotorPolicies.subscriber.address,
        newValue: ''
      };
      this.subscriberInfo.push(editLastName);

    }
    else{
      let editLastName:EditContactChangeInfo={
        changeHead: 'Geographical address',
        oldValue: '',
        newValue: ''
      };
      this.subscriberInfo.push(editLastName);
    }

  }

  this.fgSubscriberInfo.get('geoaddressFormControl')?.valueChanges.subscribe(selectedValue => {
    this.subscriberInfo.forEach(x=>{
      if(x.changeHead=='Geographical address'){
        x.newValue=selectedValue;
      }
    })
  })

}


btnModifyProfession(profession:boolean){
  this.profession=!profession;


  if(this.subscriberInfo.some(x=>x.changeHead=='Profession'))
  {
  }
  else{
    if(this.profilePolicyResp.nonLifeMotorPolicies.subscriber!=null){
      let editLastName:EditContactChangeInfo={
        changeHead: 'Profession',
        oldValue: this.profilePolicyResp.nonLifeMotorPolicies.subscriber.profession,
        newValue: ''
      };
      this.subscriberInfo.push(editLastName);

    }
    else{
      let editLastName:EditContactChangeInfo={
        changeHead: 'Profession',
        oldValue: '',
        newValue: ''
      };
      this.subscriberInfo.push(editLastName);
    }

  }

  this.fgSubscriberInfo.get('professionFormControl')?.valueChanges.subscribe(selectedValue => {
    this.subscriberInfo.forEach(x=>{
      if(x.changeHead=='Profession'){
        x.newValue=selectedValue;
      }
    })
  })

}


btnModifyStructure(structure:boolean){
  this.structure=!structure;
  if(this.subscriberInfo.some(x=>x.changeHead=='Structure'))
  {
  }
  else{
    if(this.profilePolicyResp.nonLifeMotorPolicies.subscriber!=null){
      let editLastName:EditContactChangeInfo={
        changeHead: 'Structure',
        oldValue: this.profilePolicyResp.nonLifeMotorPolicies.subscriber.employer,
        newValue: ''
      };
      this.subscriberInfo.push(editLastName);

    }
    else{
      let editLastName:EditContactChangeInfo={
        changeHead: 'Structure',
        oldValue: '',
        newValue: ''
      };
      this.subscriberInfo.push(editLastName);
    }

  }

  this.fgSubscriberInfo.get('structureFormControl')?.valueChanges.subscribe(selectedValue => {
    this.subscriberInfo.forEach(x=>{
      if(x.changeHead=='Structure'){
        x.newValue=selectedValue;
      }
    })
  })

}

btnModifyAgency(agency:boolean){
  this.agency=!agency;
  if(this.subscriberInfo.some(x=>x.changeHead=='Agency'))
  {
  }
  else{
    if(this.profilePolicyResp.nonLifeMotorPolicies.agent!=null){
      let editLastName:EditContactChangeInfo={
        changeHead: 'Agency',
        oldValue: this.profilePolicyResp.nonLifeMotorPolicies.agent.nameagent,
        newValue: ''
      };
      this.subscriberInfo.push(editLastName);

    }
    else{
      let editLastName:EditContactChangeInfo={
        changeHead: 'Agency',
        oldValue: '',
        newValue: ''
      };
      this.subscriberInfo.push(editLastName);
    }

  }

  this.fgSubscriberInfo.get('agencyFormControl')?.valueChanges.subscribe(selectedValue => {
    this.subscriberInfo.forEach(x=>{
      if(x.changeHead=='Agency'){
        x.newValue=selectedValue;
      }
    })
  })

}
btnModifyBankAccId(bankaccid:boolean){
  this.bankaccid=!bankaccid;
  if(this.subscriberInfo.some(x=>x.changeHead=='Bank Account Identity'))
  {
  }
  else{
    if(this.profilePolicyResp.nonLifeMotorPolicies.subscriber!=null){
      let editLastName:EditContactChangeInfo={
        changeHead: 'Bank Account Identity',
        oldValue: JSON.stringify(this.profilePolicyResp.nonLifeMotorPolicies.subscriber.rib),
        newValue: ''
      };
      this.subscriberInfo.push(editLastName);

    }
    else{
      let editLastName:EditContactChangeInfo={
        changeHead: 'Bank Account Identity',
        oldValue: '',
        newValue: ''
      };
      this.subscriberInfo.push(editLastName);
    }

  }

  this.fgSubscriberInfo.get('bankaccidFormControl')?.valueChanges.subscribe(selectedValue => {
    this.subscriberInfo.forEach(x=>{
      if(x.changeHead=='Bank Account Identity'){
        x.newValue=selectedValue;
      }
    })
  })

}

  btnModifySex(sex:boolean){
    this.sex=!sex;
    let editGender:EditContactChangeInfo={
      changeHead: '',
      oldValue: '',
      newValue: ''
    };
    editGender.changeHead="Sex";
    editGender.oldValue=this.fgSubscriberInfo.value.sexFormControl;
    let dialogbox=this.dialog.open(PolicyMngpolicyViewlifesubsMdfyGenderComponent);
    dialogbox.afterClosed().subscribe(data=>{
    this.gender=this.agentpoliciesservice.getGender();

    let gendervalue: string = '';
    if(this.gender=="Féminin"){
      gendervalue=this.gender;
      this.fgSubscriberInfo.patchValue({
      sexFormControl:gendervalue
    })
  }
  else if(this.gender=="Masculin"){
    gendervalue=this.gender;
    this.fgSubscriberInfo.patchValue({
    sexFormControl:gendervalue
    })
  }

  editGender.newValue=this.fgSubscriberInfo.value.sexFormControl;

  this.subscriberInfo.push(editGender);
})
  }

  btnModifyIDCardNature(idnature:boolean){
    this.idnature=!idnature;
    let editIDCardNature:EditContactChangeInfo={
      changeHead: '',
      oldValue: '',
      newValue: ''
    };
    editIDCardNature.changeHead="ID CardNature";
    editIDCardNature.oldValue=this.fgSubscriberInfo.value.idnatureFormControl;
    let dialogbox=this.dialog.open(PolicyMngpolicyViewlifesubsMdfyIdcardnatureComponent);
    dialogbox.afterClosed().subscribe(data=>{
    this.idcardnature=this.agentpoliciesservice.getIdnature();
    let idcardvalue:string='';

    if (this.idcardnature =='CNI') {
      idcardvalue = 'CNI';
    }
     else if (this.idcardnature == 'PASSPORT') {
      idcardvalue = 'PASSPORT';
    }
    else if (this.idcardnature =='PERMIS') {
      idcardvalue = 'PERMIS';
    }
    else if (this.idcardnature=='ATTESTATION') {
      idcardvalue = 'ATTESTATION';
    }
    else if (this.idcardnature =='NON_DEFINI') {
      idcardvalue = 'NON_DEFINI';
    }

    this.fgSubscriberInfo.patchValue({
        idnatureFormControl:idcardvalue
    })

    editIDCardNature.newValue=this.fgSubscriberInfo.value.idnatureFormControl;

    this.subscriberInfo.push(editIDCardNature);
  })

  }

  btnModifyMatrimonialStatus(matrimonialstatus:boolean){
    this.matrimonialstatus=!matrimonialstatus;
    let editMatrimonialStatus:EditContactChangeInfo={
      changeHead: '',
      oldValue: '',
      newValue: ''
    };
    editMatrimonialStatus.changeHead="Matrimonial Status";
    editMatrimonialStatus.oldValue=this.fgSubscriberInfo.value.matrimonialFormControl;

    let dialogbox=this.dialog.open(PolicyMngpolicyViewlifesubsMdfyMatrimonialstatusComponent);
    dialogbox.afterClosed().subscribe(data=>{
    this.matrimonialstatusvalue=this.agentpoliciesservice.getMatrimonialstatus();

    let matristatus:string='';
    if(this.matrimonialstatusvalue=='Single'){
      matristatus='Single';
    }
    else if(this.matrimonialstatusvalue=='Married'){
      matristatus='Married';
    }
    else if(this.matrimonialstatusvalue=='Divorced'){
      matristatus='Divorced';
    }
    this.fgSubscriberInfo.patchValue({
      matrimonialFormControl:matristatus
  })
  editMatrimonialStatus.newValue=this.fgSubscriberInfo.value.matrimonialFormControl;

  this.subscriberInfo.push(editMatrimonialStatus);
    })
  }

  btnModifyBank(bankname:boolean){
    this.bankname=!bankname;
    let editBank:EditContactChangeInfo={
      changeHead: '',
      oldValue: '',
      newValue: ''
    };
    editBank.changeHead="Bank/Agency";
    editBank.oldValue=this.fgSubscriberInfo.value.banknameFormControl;

    let dialogbox= this.dialog.open(PolicyMngpolicyViewlifesubsMdfyBankComponent);
    dialogbox.afterClosed().subscribe(data=>{
    let bank:string='';
    bank=this.agentpoliciesservice.getBank();
    this.fgSubscriberInfo.patchValue({
      banknameFormControl:bank
    })

    editBank.newValue=this.fgSubscriberInfo.value.banknameFormControl;

    this.subscriberInfo.push(editBank);
  })

  }



  fnSubscriberInfo(){

    this.agentpoliciesservice.setsubscriberlastname(this.fgSubscriberInfo.value.lastnameFormControl);
    this.agentpoliciesservice.setsubscriberfirstname(this.fgSubscriberInfo.value.firstnameFormControl);
    this.agentpoliciesservice.setDob(this.fgSubscriberInfo.value.dobFormControl);
    this.agentpoliciesservice.setGender(this.fgSubscriberInfo.value.sexFormControl);
    this.agentpoliciesservice.setIdnature(this.fgSubscriberInfo.value.idnatureFormControl);
    this.agentpoliciesservice.setIdCardNo(this.fgSubscriberInfo.value.idnumFormControl);
    this.agentpoliciesservice.setPhoneNo(this.fgSubscriberInfo.value.phoneFormControl);
    this.agentpoliciesservice.setEmailId(this.fgSubscriberInfo.value.emailFormControl);
    this.agentpoliciesservice.setGeographicalAddress(this.fgSubscriberInfo.value.geoaddressFormControl);
    this.agentpoliciesservice.setPostalAddress(this.fgSubscriberInfo.value.postaladdressFormControl);
    this.agentpoliciesservice.setMatrimonialstatus(this.fgSubscriberInfo.value.matrimonialFormControl);
    this.agentpoliciesservice.setProfession(this.fgSubscriberInfo.value.professionFormControl);
    this.agentpoliciesservice.setStructure(this.fgSubscriberInfo.value.structureFormControl);
    this.agentpoliciesservice.setBank(this.fgSubscriberInfo.value.banknameFormControl);
    this.agentpoliciesservice.setAgency(this.fgSubscriberInfo.value.agencyFormControl);
    this.agentpoliciesservice.setBankAccID2(this.fgSubscriberInfo.value.bankaccidFormControl);

    this.editAutoReq=JSON.parse(this.updateservice.g_fnGetViewAutoReq());


    // this.subscriberInfo.splice(this.subscriberInfo.findIndex(x=>x.newValue===''),1);

    this.editAutoReq.subscriberChangeInfoList=this.subscriberInfo;

    this.updateservice.g_fnSetViewAutoReq(JSON.stringify(this.editAutoReq));
    console.log("req2",this.editAutoReq);

  }
}
