import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { PolicyMngpolicyViewlifesubsMdfyBankComponent } from '../policy-mngpolicy-viewlifesubs-mdfy-bank/policy-mngpolicy-viewlifesubs-mdfy-bank.component';
import { PolicyMngpolicyViewlifesubsMdfyGenderComponent } from '../policy-mngpolicy-viewlifesubs-mdfy-gender/policy-mngpolicy-viewlifesubs-mdfy-gender.component';
import { PolicyMngpolicyViewlifesubsMdfyIdcardnatureComponent } from '../policy-mngpolicy-viewlifesubs-mdfy-idcardnature/policy-mngpolicy-viewlifesubs-mdfy-idcardnature.component';
import { PolicyMngpolicyViewlifesubsMdfyMatrimonialstatusComponent } from '../policy-mngpolicy-viewlifesubs-mdfy-matrimonialstatus/policy-mngpolicy-viewlifesubs-mdfy-matrimonialstatus.component';
import { ProfilePolicyResp } from '&app/agent-modules/models/AgentPoliciesDS';
import { BeneficaryChangeInfo, EditContactChangeInfo, EditContractCustDtls, EditContractRequestInfo } from '&app/agent-modules/models/PolicyUpate';
import { Gender, IDCardType } from '&app/agent-modules/models/commonDS';
import { AgentpoliciesServiceService } from '&app/agent-modules/services/agentpolicies-service.service';
import { PolicyUpdateServiceService } from '&app/agent-modules/services/policy-update-service.service';

@Component({
  selector: 'app-policy-mngpolicy-viewlifeins',
  templateUrl: './policy-mngpolicy-viewlifeins.component.html',
  styleUrls: ['./policy-mngpolicy-viewlifeins.component.scss']
})
export class PolicyMngpolicyViewlifeinsComponent implements OnInit {


  hideRequired: boolean = true;

  profilePolicyResp:ProfilePolicyResp;
  beneficaryChangeInfo:BeneficaryChangeInfo={
    beneficaryChanged: false,
    leagalBeneficary: false,
    beneficaryInfoChangeList: []
  }
  insuredInfo:EditContactChangeInfo[]=[];
  editContractCustDtls:EditContractCustDtls={
    eMail: '',
    name: '',
    phoneNumber: ''
  }
  editContractReq:EditContractRequestInfo={
    custemerMail: '',
    customerDtls: this.editContractCustDtls,
    policyNo: '',
    productType: '',
    sLACategory: 6,
    beneficaryInfo: this.beneficaryChangeInfo,
    files: [],
    subscriberChangeInfoList: [],
    insuredChangeInfoList: this.insuredInfo,
    statusChangeInfoList: [],
    contribuitionChangeInfo: []
}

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

  myFormLifeViewInsured = this.formBuilder.group({

    lastnameFormControl: new FormControl(''),
    firstnameFormControl: new FormControl(''),
    dobFormControl: new FormControl(''),
    placeofbirthFormControl: new FormControl(''),
    sexFormControl: new FormControl(''),
    idnatureFormControl: new FormControl(''),
    idnumFormControl: new FormControl(''),
    phoneFormControl: new FormControl('', [Validators.pattern(("[0-9]\\d{9}"))]),
    emailFormControl: new FormControl('', [Validators.email,]),
    geoaddressFormControl: new FormControl(''),
    postaladdressFormControl: new FormControl(''),
    matrimonialFormControl: new FormControl(''),
    professionFormControl: new FormControl(''),
    structureFormControl: new FormControl(''),
    banknameFormControl: new FormControl(''),
    agencyFormControl:new FormControl(''),
    bankaccidFormControl: new FormControl('', [Validators.pattern(("[0-9]\\d{23}"))]),

  });

  dobmodify:boolean=false;

  constructor(private updateservice:PolicyUpdateServiceService,public datepipe: DatePipe,private formBuilder: FormBuilder,private dialog: MatDialog,private agentpoliciesservice: AgentpoliciesServiceService) { }

  ngOnInit(): void {

    this.profilePolicyResp = this.agentpoliciesservice.getCustomerPolicyDetails();
    console.log("vj3",this.profilePolicyResp);

    let gender: string = '';
    if (this.profilePolicyResp.lifePolicies.insured.gender == Gender.Male) {
      gender = "Male";
    }
    else if (this.profilePolicyResp.lifePolicies.insured.gender == Gender.Female) {
      gender = "Female";
    }

    let idcardtype: string = '';
    if (this.profilePolicyResp.lifePolicies.insured.idCardType == IDCardType.CNI) {
      idcardtype = "CNI";
    }
    else if (this.profilePolicyResp.lifePolicies.insured.idCardType == IDCardType.PASSPORT) {
      idcardtype = "PASSPORT";
    }
    else if (this.profilePolicyResp.lifePolicies.insured.idCardType == IDCardType.PERMIS) {
      idcardtype = "PERMIS";
    }
    else if (this.profilePolicyResp.lifePolicies.insured.idCardType == IDCardType.ATTESTATION) {
      idcardtype = "ATTESTATION";
    }
    else if (this.profilePolicyResp.lifePolicies.insured.idCardType == IDCardType.NON_DEFINI) {
      idcardtype = "NON_DEFINI";
    }

    if(this.profilePolicyResp.lifePolicies.insured.birthdate){
      this.myFormLifeViewInsured.patchValue({
        dobFormControl: this.datepipe.transform(this.profilePolicyResp.lifePolicies.insured.birthdate, 'dd-MM-yyyy')})
    }

    this.myFormLifeViewInsured.patchValue({
      lastnameFormControl: this.profilePolicyResp.lifePolicies.insured.lastname,
      firstnameFormControl: this.profilePolicyResp.lifePolicies.insured.firstname,
      placeofbirthFormControl: this.profilePolicyResp.lifePolicies.insured.birthplace,
      sexFormControl: gender,
      idnatureFormControl: idcardtype,
      idnumFormControl: this.profilePolicyResp.lifePolicies.insured.idNumber,
      phoneFormControl: this.profilePolicyResp.lifePolicies.insured.phone,
      emailFormControl: this.profilePolicyResp.lifePolicies.insured.email,
      geoaddressFormControl: this.profilePolicyResp.lifePolicies.insured.address,
      postaladdressFormControl: this.profilePolicyResp.lifePolicies.insured.postalAddress,
      matrimonialFormControl: this.profilePolicyResp.lifePolicies.insured.matrimonialstatus,
      professionFormControl: this.profilePolicyResp.lifePolicies.insured.employer,
      structureFormControl: this.profilePolicyResp.lifePolicies.insured.structure,
      agencyFormControl: this.profilePolicyResp.lifePolicies.agent.nameagent,
      banknameFormControl: this.profilePolicyResp.lifePolicies.bank.label,
      bankaccidFormControl: this.profilePolicyResp.lifePolicies.insured.rib
    })
  }



  btnModifyLastName(data:boolean) {
    this.lastname=!data;

    if(this.insuredInfo.some(x=>x.changeHead=='Last Name'))
    {
    }
    else{
      if(this.profilePolicyResp.lifePolicies.insured!=null){
        let editLastName:EditContactChangeInfo={
          changeHead: 'Last Name',
          oldValue: this.profilePolicyResp.lifePolicies.insured.lastname,
          newValue: ''
        };
        this.insuredInfo.push(editLastName);

      }
      else{
        let editLastName:EditContactChangeInfo={
          changeHead: 'Last Name',
          oldValue: '',
          newValue: ''
        };
        this.insuredInfo.push(editLastName);
      }

    }

    this.myFormLifeViewInsured.get('lastnameFormControl')?.valueChanges.subscribe(selectedValue => {
      this.insuredInfo.forEach(x=>{
        if(x.changeHead=='Last Name'){
          x.newValue=selectedValue;
        }
      })
    })
  }

  btnModifyFirstName(name:boolean){
     this.firstname=!name;

     if(this.insuredInfo.some(x=>x.changeHead=='First Name'))
     {
     }
     else{
       if(this.profilePolicyResp.lifePolicies.insured!=null){
         let editLastName:EditContactChangeInfo={
           changeHead: 'First Name',
           oldValue: this.profilePolicyResp.lifePolicies.insured.firstname,
           newValue: ''
         };
         this.insuredInfo.push(editLastName);

       }
       else{
         let editLastName:EditContactChangeInfo={
           changeHead: 'First Name',
           oldValue: '',
           newValue: ''
         };
         this.insuredInfo.push(editLastName);
       }

     }

     this.myFormLifeViewInsured.get('firstnameFormControl')?.valueChanges.subscribe(selectedValue => {
       this.insuredInfo.forEach(x=>{
         if(x.changeHead=='First Name'){
           x.newValue=selectedValue;
         }
       })
     })

  }

  btnModifyDob(){

    this.dobmodify=true;

     if(this.insuredInfo.some(x=>x.changeHead=='Date of Birth'))
     {
     }
     else{
       if(this.profilePolicyResp.lifePolicies.insured!=null){
         let editLastName:EditContactChangeInfo={
           changeHead: 'Date of Birth',
           oldValue: this.profilePolicyResp.lifePolicies.insured.birthdate,
           newValue: ''
         };
         this.insuredInfo.push(editLastName);

       }
       else{
         let editLastName:EditContactChangeInfo={
           changeHead: 'Date of Birth',
           oldValue: '',
           newValue: ''
         };
         this.insuredInfo.push(editLastName);
       }

     }

     this.myFormLifeViewInsured.get('dobFormControl')?.valueChanges.subscribe(selectedValue => {
       this.insuredInfo.forEach(x=>{
         if(x.changeHead=='Date of Birth'){
           x.newValue=selectedValue;
         }
       })
     })

  }

  btnModifyPlaceBirth(place:boolean){
     this.placebirth=!place;

     if(this.insuredInfo.some(x=>x.changeHead=='Place of Birth'))
     {
     }
     else{
       if(this.profilePolicyResp.lifePolicies.insured!=null){
         let editLastName:EditContactChangeInfo={
           changeHead: 'Place of Birth',
           oldValue: this.profilePolicyResp.lifePolicies.insured.birthplace,
           newValue: ''
         };
         this.insuredInfo.push(editLastName);

       }
       else{
         let editLastName:EditContactChangeInfo={
           changeHead: 'Place of Birth',
           oldValue: '',
           newValue: ''
         };
         this.insuredInfo.push(editLastName);
       }

     }

     this.myFormLifeViewInsured.get('placeofbirthFormControl')?.valueChanges.subscribe(selectedValue => {
       this.insuredInfo.forEach(x=>{
         if(x.changeHead=='Place of Birth'){
           x.newValue=selectedValue;
         }
       })
     })

  }

  btnModifyIdNum(id:boolean){
     this.idnum=!id;

     if(this.insuredInfo.some(x=>x.changeHead=='ID Number'))
     {
     }
     else{
       if(this.profilePolicyResp.lifePolicies.insured!=null){
         let editLastName:EditContactChangeInfo={
           changeHead: 'ID Number',
           oldValue: this.profilePolicyResp.lifePolicies.insured.idNumber,
           newValue: ''
         };
         this.insuredInfo.push(editLastName);

       }
       else{
         let editLastName:EditContactChangeInfo={
           changeHead: 'ID Number',
           oldValue: '',
           newValue: ''
         };
         this.insuredInfo.push(editLastName);
       }

     }

     this.myFormLifeViewInsured.get('idnumFormControl')?.valueChanges.subscribe(selectedValue => {
       this.insuredInfo.forEach(x=>{
         if(x.changeHead=='ID Number'){
           x.newValue=selectedValue;
         }
       })
     })


  }

  btnModifyPhone(phone:boolean){
     this.phone=!phone;

     if(this.insuredInfo.some(x=>x.changeHead=='Phone Number'))
     {
     }
     else{
       if(this.profilePolicyResp.lifePolicies.insured!=null){
         let editLastName:EditContactChangeInfo={
           changeHead: 'Phone Number',
           oldValue: this.profilePolicyResp.lifePolicies.insured.phone,
           newValue: ''
         };
         this.insuredInfo.push(editLastName);

       }
       else{
         let editLastName:EditContactChangeInfo={
           changeHead: 'Phone Number',
           oldValue: '',
           newValue: ''
         };
         this.insuredInfo.push(editLastName);
       }

     }

     this.myFormLifeViewInsured.get('phoneFormControl')?.valueChanges.subscribe(selectedValue => {
       this.insuredInfo.forEach(x=>{
         if(x.changeHead=='Phone Number'){
           x.newValue=selectedValue;
         }
       })
     })

  }

  btnModifyEmail(mail:boolean){
     this.email=!mail;

     if(this.insuredInfo.some(x=>x.changeHead=='E-mail address'))
     {
     }
     else{
       if(this.profilePolicyResp.lifePolicies.insured!=null){
         let editLastName:EditContactChangeInfo={
           changeHead: 'E-mail address',
           oldValue: this.profilePolicyResp.lifePolicies.insured.email,
           newValue: ''
         };
         this.insuredInfo.push(editLastName);

       }
       else{
         let editLastName:EditContactChangeInfo={
           changeHead: 'E-mail address',
           oldValue: '',
           newValue: ''
         };
         this.insuredInfo.push(editLastName);
       }

     }

     this.myFormLifeViewInsured.get('emailFormControl')?.valueChanges.subscribe(selectedValue => {
       this.insuredInfo.forEach(x=>{
         if(x.changeHead=='E-mail address'){
           x.newValue=selectedValue;
         }
       })
     })

  }

  btnModifyGeoAddress(address:boolean){
     this.geoaddress=!address;


     if(this.insuredInfo.some(x=>x.changeHead=='Geographical address'))
     {
     }
     else{
       if(this.profilePolicyResp.lifePolicies.insured!=null){
         let editLastName:EditContactChangeInfo={
           changeHead: 'Geographical address',
           oldValue: this.profilePolicyResp.lifePolicies.insured.address,
           newValue: ''
         };
         this.insuredInfo.push(editLastName);

       }
       else{
         let editLastName:EditContactChangeInfo={
           changeHead: 'Geographical address',
           oldValue: '',
           newValue: ''
         };
         this.insuredInfo.push(editLastName);
       }

     }

     this.myFormLifeViewInsured.get('geoaddressFormControl')?.valueChanges.subscribe(selectedValue => {
       this.insuredInfo.forEach(x=>{
         if(x.changeHead=='Geographical address'){
           x.newValue=selectedValue;
         }
       })
     })

  }

  btnModifyPostAddress(postaddress:boolean){
     this.postaddress=!postaddress;


     if(this.insuredInfo.some(x=>x.changeHead=='Postal address'))
     {
     }
     else{
       if(this.profilePolicyResp.lifePolicies.insured!=null){
         let editLastName:EditContactChangeInfo={
           changeHead: 'Postal address',
           oldValue: this.profilePolicyResp.lifePolicies.insured.postalAddress,
           newValue: ''
         };
         this.insuredInfo.push(editLastName);

       }
       else{
         let editLastName:EditContactChangeInfo={
           changeHead: 'Postal address',
           oldValue: '',
           newValue: ''
         };
         this.insuredInfo.push(editLastName);
       }

     }

     this.myFormLifeViewInsured.get('postaladdressFormControl')?.valueChanges.subscribe(selectedValue => {
       this.insuredInfo.forEach(x=>{
         if(x.changeHead=='Postal address'){
           x.newValue=selectedValue;
         }
       })
     })

  }

  btnModifyProfession(profession:boolean){
     this.profession=!profession;


     if(this.insuredInfo.some(x=>x.changeHead=='Profession'))
     {
     }
     else{
       if(this.profilePolicyResp.lifePolicies.insured!=null){
         let editLastName:EditContactChangeInfo={
           changeHead: 'Profession',
           oldValue: this.profilePolicyResp.lifePolicies.insured.employer,
           newValue: ''
         };
         this.insuredInfo.push(editLastName);

       }
       else{
         let editLastName:EditContactChangeInfo={
           changeHead: 'Profession',
           oldValue: '',
           newValue: ''
         };
         this.insuredInfo.push(editLastName);
       }

     }

     this.myFormLifeViewInsured.get('professionFormControl')?.valueChanges.subscribe(selectedValue => {
       this.insuredInfo.forEach(x=>{
         if(x.changeHead=='Profession'){
           x.newValue=selectedValue;
         }
       })
     })

  }

  btnModifyStructure(structure:boolean){
     this.structure=!structure;
     if(this.insuredInfo.some(x=>x.changeHead=='Structure'))
     {
     }
     else{
       if(this.profilePolicyResp.lifePolicies.insured!=null){
         let editLastName:EditContactChangeInfo={
           changeHead: 'Structure',
            oldValue: this.profilePolicyResp.lifePolicies.insured.structure,
           newValue: ''
         };
         this.insuredInfo.push(editLastName);

       }
       else{
         let editLastName:EditContactChangeInfo={
           changeHead: 'Structure',
           oldValue: '',
           newValue: ''
         };
         this.insuredInfo.push(editLastName);
       }

     }

     this.myFormLifeViewInsured.get('structureFormControl')?.valueChanges.subscribe(selectedValue => {
       this.insuredInfo.forEach(x=>{
         if(x.changeHead=='Structure'){
           x.newValue=selectedValue;
         }
       })
     })

  }

  btnModifyAgency(agency:boolean){
     this.agency=!agency;
     if(this.insuredInfo.some(x=>x.changeHead=='Agency'))
     {
     }
     else{
       if(this.profilePolicyResp.lifePolicies.agent!=null){
         let editLastName:EditContactChangeInfo={
           changeHead: 'Agency',
           oldValue: this.profilePolicyResp.lifePolicies.agent.nameagent,
           newValue: ''
         };
         this.insuredInfo.push(editLastName);

       }
       else{
         let editLastName:EditContactChangeInfo={
           changeHead: 'Agency',
           oldValue: '',
           newValue: ''
         };
         this.insuredInfo.push(editLastName);
       }

     }

     this.myFormLifeViewInsured.get('agencyFormControl')?.valueChanges.subscribe(selectedValue => {
       this.insuredInfo.forEach(x=>{
         if(x.changeHead=='Agency'){
           x.newValue=selectedValue;
         }
       })
     })

  }

  btnModifyBankAccId(bankaccid:boolean){
     this.bankaccid=!bankaccid;
     if(this.insuredInfo.some(x=>x.changeHead=='Bank Account Identity'))
     {
     }
     else{
       if(this.profilePolicyResp.lifePolicies.bank!=null){
         let editLastName:EditContactChangeInfo={
           changeHead: 'Bank Account Identity',
           oldValue: JSON.stringify(this.profilePolicyResp.lifePolicies.bank.id),
           newValue: ''
         };
         this.insuredInfo.push(editLastName);

       }
       else{
         let editLastName:EditContactChangeInfo={
           changeHead: 'Bank Account Identity',
           oldValue: '',
           newValue: ''
         };
         this.insuredInfo.push(editLastName);
       }

     }

     this.myFormLifeViewInsured.get('bankaccidFormControl')?.valueChanges.subscribe(selectedValue => {
       this.insuredInfo.forEach(x=>{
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
    editGender.oldValue=this.myFormLifeViewInsured.value.sexFormControl;

    let dialogbox=this.dialog.open(PolicyMngpolicyViewlifesubsMdfyGenderComponent);
    dialogbox.afterClosed().subscribe(data=>{
    this.gender=this.agentpoliciesservice.getGender();

    let gendervalue: string = '';
    if(this.gender=="Féminin"){
      gendervalue=this.gender;
      this.myFormLifeViewInsured.patchValue({
      sexFormControl:gendervalue
    })
  }
  else if(this.gender=="Masculin"){
    gendervalue=this.gender;
    this.myFormLifeViewInsured.patchValue({
    sexFormControl:gendervalue
    })
  }
  editGender.newValue=this.myFormLifeViewInsured.value.sexFormControl;

  this.insuredInfo.push(editGender);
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
    editIDCardNature.oldValue=this.myFormLifeViewInsured.value.idnatureFormControl;
    let dialogbox= this.dialog.open(PolicyMngpolicyViewlifesubsMdfyIdcardnatureComponent);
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

    this.myFormLifeViewInsured.patchValue({
        idnatureFormControl:idcardvalue
    })
    editIDCardNature.newValue=this.myFormLifeViewInsured.value.idnatureFormControl;

    this.insuredInfo.push(editIDCardNature);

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
    editMatrimonialStatus.oldValue=this.myFormLifeViewInsured.value.matrimonialFormControl;
    let dialogbox= this.dialog.open(PolicyMngpolicyViewlifesubsMdfyMatrimonialstatusComponent);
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
    this.myFormLifeViewInsured.patchValue({
      matrimonialFormControl:matristatus
  })
  editMatrimonialStatus.newValue=this.myFormLifeViewInsured.value.matrimonialFormControl;

  this.insuredInfo.push(editMatrimonialStatus);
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
    editBank.oldValue=this.myFormLifeViewInsured.value.banknameFormControl;
    let dialogbox= this.dialog.open(PolicyMngpolicyViewlifesubsMdfyBankComponent);
    dialogbox.afterClosed().subscribe(data=>{
    let bank:string='';
    bank=this.agentpoliciesservice.getBank();
    this.myFormLifeViewInsured.patchValue({
      banknameFormControl:bank
    })
    editBank.newValue=this.myFormLifeViewInsured.value.banknameFormControl;

    this.insuredInfo.push(editBank);
  })
  }

  fnInsurerInfo(){

    this.agentpoliciesservice.setsubscriberlastname2(this.myFormLifeViewInsured.value.lastnameFormControl);
    this.agentpoliciesservice.setsubscriberfirstname2(this.myFormLifeViewInsured.value.firstnameFormControl);
    this.agentpoliciesservice.setDob2(this.myFormLifeViewInsured.value.dobFormControl);
    this.agentpoliciesservice.setPlaceOfBirth2(this.myFormLifeViewInsured.value.placeofbirthFormControl);
    this.agentpoliciesservice.setGender2(this.myFormLifeViewInsured.value.sexFormControl);
    this.agentpoliciesservice.setIdnature2(this.myFormLifeViewInsured.value.idnatureFormControl);
    this.agentpoliciesservice.setIdCardNo2(this.myFormLifeViewInsured.value.idnumFormControl);
    this.agentpoliciesservice.setPhoneNo2(this.myFormLifeViewInsured.value.phoneFormControl);
    this.agentpoliciesservice.setEmailId2(this.myFormLifeViewInsured.value.emailFormControl);
    this.agentpoliciesservice.setGeographicalAddress2(this.myFormLifeViewInsured.value.geoaddressFormControl);
    this.agentpoliciesservice.setPostalAddress2(this.myFormLifeViewInsured.value.postaladdressFormControl);
    this.agentpoliciesservice.setMatrimonialstatus2(this.myFormLifeViewInsured.value.matrimonialFormControl);
    this.agentpoliciesservice.setStructure2(this.myFormLifeViewInsured.value.structureFormControl);
    this.agentpoliciesservice.setProfession2(this.myFormLifeViewInsured.value.professionFormControl);
    this.agentpoliciesservice.setBank2(this.myFormLifeViewInsured.value.banknameFormControl);
    this.agentpoliciesservice.setAgency2(this.myFormLifeViewInsured.value.agencyFormControl);
    this.agentpoliciesservice.setBankAccID22(this.myFormLifeViewInsured.value.bankaccidFormControl);

    this.editContractReq=JSON.parse(this.updateservice.g_fnGetViewLifeReq());


    // this.insuredInfo.splice(this.insuredInfo.findIndex(x=>x.newValue===''),1);

    this.editContractReq.insuredChangeInfoList=this.insuredInfo;

    this.updateservice.g_fnSetViewLifeReq(JSON.stringify(this.editContractReq));
    console.log("req3",this.editContractReq);


  }

}
