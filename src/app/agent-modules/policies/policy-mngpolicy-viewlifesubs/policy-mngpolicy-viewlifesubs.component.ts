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
import { IDCardType } from '&app/agent-modules/models/commonDS';
import { AgentpoliciesServiceService } from '&app/agent-modules/services/agentpolicies-service.service';
import { PolicyUpdateServiceService } from '&app/agent-modules/services/policy-update-service.service';

@Component({
  selector: 'app-policy-mngpolicy-viewlifesubs',
  templateUrl: './policy-mngpolicy-viewlifesubs.component.html',
  styleUrls: ['./policy-mngpolicy-viewlifesubs.component.scss'],
})
export class PolicyMngpolicyViewlifesubsComponent implements OnInit {

  hideRequired: boolean = true;
  profilePolicyResp: ProfilePolicyResp;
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


  beneficaryChangeInfo:BeneficaryChangeInfo={
    beneficaryChanged: false,
    leagalBeneficary: false,
    beneficaryInfoChangeList: []
  }
  subscriberInfo:EditContactChangeInfo[]=[];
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
    subscriberChangeInfoList: this.subscriberInfo,
    insuredChangeInfoList: [],
    statusChangeInfoList: [],
    contribuitionChangeInfo: []
}

  myFormLifeViewSubscriber = this.formBuilder.group({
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
    agencyFormControl: new FormControl(''),
    bankaccidFormControl: new FormControl('', [Validators.pattern(("[0-9]\\d{23}"))]),

  });


  dobmodify:boolean=false;

  constructor(public datepipe: DatePipe,private formBuilder: FormBuilder,private dialog: MatDialog,private agentpoliciesservice: AgentpoliciesServiceService,private updateservice:PolicyUpdateServiceService
  ) {}

  ngOnInit(): void {


    this.profilePolicyResp = this.agentpoliciesservice.getCustomerPolicyDetails();
    console.log('vj2', this.profilePolicyResp);

    // let gender: string = '';
    // if (this.profilePolicyResp.lifePolicies.subscriber.profile.gender == Gender.Male) {
    //   gender = "Male";
    // }
    // else if (this.profilePolicyResp.lifePolicies.subscriber.profile.gender == Gender.Female) {
    //   gender = "Female";
    // }

    let idcardtype: string = '';
    if (
      this.profilePolicyResp.lifePolicies.subscriber.idCardType ==
      IDCardType.CNI
    ) {
      idcardtype = 'CNI';
    } else if (
      this.profilePolicyResp.lifePolicies.subscriber.idCardType ==
      IDCardType.PASSPORT
    ) {
      idcardtype = 'PASSPORT';
    } else if (
      this.profilePolicyResp.lifePolicies.subscriber.idCardType ==
      IDCardType.PERMIS
    ) {
      idcardtype = 'PERMIS';
    } else if (
      this.profilePolicyResp.lifePolicies.subscriber.idCardType ==
      IDCardType.ATTESTATION
    ) {
      idcardtype = 'ATTESTATION';
    } else if (
      this.profilePolicyResp.lifePolicies.subscriber.idCardType ==
      IDCardType.NON_DEFINI
    ) {
      idcardtype = 'NON_DEFINI';
    }




    console.log('sss', this.profilePolicyResp.lifePolicies.subscriber);

    if (this.profilePolicyResp.lifePolicies.subscriber != null) {
      this.myFormLifeViewSubscriber.patchValue({
        placeofbirthFormControl:
          this.profilePolicyResp.lifePolicies.subscriber.birthplace,
        idnatureFormControl: idcardtype,
        idnumFormControl:
          this.profilePolicyResp.lifePolicies.subscriber.idCardNumber,
        phoneFormControl:
          this.profilePolicyResp.lifePolicies.subscriber.telephone,
        emailFormControl: this.profilePolicyResp.lifePolicies.subscriber.email,
        geoaddressFormControl:
          this.profilePolicyResp.lifePolicies.subscriber.address,
        postaladdressFormControl:
          this.profilePolicyResp.lifePolicies.subscriber.postalAddress,
        matrimonialFormControl:
          this.profilePolicyResp.lifePolicies.subscriber.matrimonialStatus,
        professionFormControl:
          this.profilePolicyResp.lifePolicies.subscriber.employer,
        // structureFormControl: this.profilePolicyResp.lifePolicies.subscriber.,
        banknameFormControl: this.profilePolicyResp.lifePolicies.bank.label,
        agencyFormControl: this.profilePolicyResp.lifePolicies.agent.nameagent,
        bankaccidFormControl: this.profilePolicyResp.lifePolicies.ribKey,
      });

      if (this.profilePolicyResp.lifePolicies.subscriber.profile != null) {

        if(this.profilePolicyResp.lifePolicies.subscriber.profile.birthdate){
          this.myFormLifeViewSubscriber.patchValue({
            dobFormControl: this.datepipe.transform(this.profilePolicyResp.lifePolicies.subscriber.profile.birthdate, 'dd-MM-yyyy')})
        }

        this.myFormLifeViewSubscriber.patchValue({
          lastnameFormControl:this.profilePolicyResp.lifePolicies.subscriber.profile.lastname,
          firstnameFormControl:this.profilePolicyResp.lifePolicies.subscriber.profile.firstname,
          sexFormControl:this.profilePolicyResp.lifePolicies.subscriber.profile.gender,
        });
      }
    }

  }

  btnModifyLastName(data:boolean) {
    this.lastname=!data;

    if(this.subscriberInfo.some(x=>x.changeHead=='Last Name'))
    {
    }
    else{
      if(this.profilePolicyResp.lifePolicies.subscriber.profile!=null){
        let editLastName:EditContactChangeInfo={
          changeHead: 'Last Name',
          oldValue: this.profilePolicyResp.lifePolicies.subscriber.profile.lastname,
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

    this.myFormLifeViewSubscriber.get('lastnameFormControl')?.valueChanges.subscribe(selectedValue => {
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
       if(this.profilePolicyResp.lifePolicies.subscriber.profile!=null){
         let editLastName:EditContactChangeInfo={
           changeHead: 'First Name',
           oldValue: this.profilePolicyResp.lifePolicies.subscriber.profile.firstname,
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

     this.myFormLifeViewSubscriber.get('firstnameFormControl')?.valueChanges.subscribe(selectedValue => {
       this.subscriberInfo.forEach(x=>{
         if(x.changeHead=='First Name'){
           x.newValue=selectedValue;
         }
       })
     })

  }

  // btnModifyDob(dob:boolean){
  //    this.dob=!dob;


  //    if(this.subscriberInfo.some(x=>x.changeHead=='Date of Birth'))
  //    {
  //    }
  //    else{
  //      if(this.profilePolicyResp.lifePolicies.subscriber.profile!=null){
  //        let editLastName:EditContactChangeInfo={
  //          changeHead: 'Date of Birth',
  //          oldValue: this.profilePolicyResp.lifePolicies.subscriber.profile.birthdate,
  //          newValue: ''
  //        };
  //        this.subscriberInfo.push(editLastName);

  //      }
  //      else{
  //        let editLastName:EditContactChangeInfo={
  //          changeHead: 'Date of Birth',
  //          oldValue: '',
  //          newValue: ''
  //        };
  //        this.subscriberInfo.push(editLastName);
  //      }

  //    }

  //    this.myFormLifeViewSubscriber.get('dobFormControl')?.valueChanges.subscribe(selectedValue => {
  //      this.subscriberInfo.forEach(x=>{
  //        if(x.changeHead=='Date of Birth'){
  //          x.newValue=selectedValue;
  //        }
  //      })
  //    })

  // }

  btnModifyDob(){

   this.dobmodify=true;
   console.log("kk",this.dobmodify);

  if(this.subscriberInfo.some(x=>x.changeHead=='Date of Birth'))
  {
  }
  else{
    if(this.profilePolicyResp.lifePolicies.subscriber.profile!=null){
      let editLastName:EditContactChangeInfo={
        changeHead: 'Date of Birth',
        oldValue: this.profilePolicyResp.lifePolicies.subscriber.profile.birthdate,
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

  this.myFormLifeViewSubscriber.get('dobFormControl')?.valueChanges.subscribe(selectedValue => {
    this.subscriberInfo.forEach(x=>{
      if(x.changeHead=='Date of Birth'){
        x.newValue=selectedValue;
      }
    })
  })
  }
  btnModifyPlaceBirth(place:boolean){
     this.placebirth=!place;

     if(this.subscriberInfo.some(x=>x.changeHead=='Place of Birth'))
     {
     }
     else{
       if(this.profilePolicyResp.lifePolicies.subscriber!=null){
         let editLastName:EditContactChangeInfo={
           changeHead: 'Place of Birth',
           oldValue: this.profilePolicyResp.lifePolicies.subscriber.birthplace,
           newValue: ''
         };
         this.subscriberInfo.push(editLastName);

       }
       else{
         let editLastName:EditContactChangeInfo={
           changeHead: 'Place of Birth',
           oldValue: '',
           newValue: ''
         };
         this.subscriberInfo.push(editLastName);
       }

     }

     this.myFormLifeViewSubscriber.get('placeofbirthFormControl')?.valueChanges.subscribe(selectedValue => {
       this.subscriberInfo.forEach(x=>{
         if(x.changeHead=='Place of Birth'){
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
       if(this.profilePolicyResp.lifePolicies.subscriber!=null){
         let editLastName:EditContactChangeInfo={
           changeHead: 'ID Number',
           oldValue: this.profilePolicyResp.lifePolicies.subscriber.idCardNumber,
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

     this.myFormLifeViewSubscriber.get('idnumFormControl')?.valueChanges.subscribe(selectedValue => {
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
       if(this.profilePolicyResp.lifePolicies.subscriber!=null){
         let editLastName:EditContactChangeInfo={
           changeHead: 'Phone Number',
           oldValue: this.profilePolicyResp.lifePolicies.subscriber.telephone,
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

     this.myFormLifeViewSubscriber.get('phoneFormControl')?.valueChanges.subscribe(selectedValue => {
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
       if(this.profilePolicyResp.lifePolicies.subscriber!=null){
         let editLastName:EditContactChangeInfo={
           changeHead: 'E-mail address',
           oldValue: this.profilePolicyResp.lifePolicies.subscriber.email,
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

     this.myFormLifeViewSubscriber.get('emailFormControl')?.valueChanges.subscribe(selectedValue => {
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
       if(this.profilePolicyResp.lifePolicies.subscriber!=null){
         let editLastName:EditContactChangeInfo={
           changeHead: 'Geographical address',
           oldValue: this.profilePolicyResp.lifePolicies.subscriber.address,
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

     this.myFormLifeViewSubscriber.get('geoaddressFormControl')?.valueChanges.subscribe(selectedValue => {
       this.subscriberInfo.forEach(x=>{
         if(x.changeHead=='Geographical address'){
           x.newValue=selectedValue;
         }
       })
     })

  }

  btnModifyPostAddress(postaddress:boolean){
     this.postaddress=!postaddress;


     if(this.subscriberInfo.some(x=>x.changeHead=='Postal address'))
     {
     }
     else{
       if(this.profilePolicyResp.lifePolicies.subscriber!=null){
         let editLastName:EditContactChangeInfo={
           changeHead: 'Postal address',
           oldValue: this.profilePolicyResp.lifePolicies.subscriber.postalAddress,
           newValue: ''
         };
         this.subscriberInfo.push(editLastName);

       }
       else{
         let editLastName:EditContactChangeInfo={
           changeHead: 'Postal address',
           oldValue: '',
           newValue: ''
         };
         this.subscriberInfo.push(editLastName);
       }

     }

     this.myFormLifeViewSubscriber.get('postaladdressFormControl')?.valueChanges.subscribe(selectedValue => {
       this.subscriberInfo.forEach(x=>{
         if(x.changeHead=='Postal address'){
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
       if(this.profilePolicyResp.lifePolicies.subscriber!=null){
         let editLastName:EditContactChangeInfo={
           changeHead: 'Profession',
           oldValue: this.profilePolicyResp.lifePolicies.subscriber.employer,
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

     this.myFormLifeViewSubscriber.get('professionFormControl')?.valueChanges.subscribe(selectedValue => {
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
       if(this.profilePolicyResp.lifePolicies.subscriber!=null){
         let editLastName:EditContactChangeInfo={
           changeHead: 'Structure',
          //  oldValue: this.profilePolicyResp.lifePolicies.subscriber.,
           oldValue: '',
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

     this.myFormLifeViewSubscriber.get('structureFormControl')?.valueChanges.subscribe(selectedValue => {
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
       if(this.profilePolicyResp.lifePolicies.agent!=null){
         let editLastName:EditContactChangeInfo={
           changeHead: 'Agency',
           oldValue: this.profilePolicyResp.lifePolicies.agent.nameagent,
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

     this.myFormLifeViewSubscriber.get('agencyFormControl')?.valueChanges.subscribe(selectedValue => {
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
       if(this.profilePolicyResp.lifePolicies!=null){
         let editLastName:EditContactChangeInfo={
           changeHead: 'Bank Account Identity',
           oldValue: this.profilePolicyResp.lifePolicies.ribKey,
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

     this.myFormLifeViewSubscriber.get('bankaccidFormControl')?.valueChanges.subscribe(selectedValue => {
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
    editGender.oldValue=this.myFormLifeViewSubscriber.value.sexFormControl;

    let dialogbox=this.dialog.open(PolicyMngpolicyViewlifesubsMdfyGenderComponent);
    dialogbox.afterClosed().subscribe(data=>{
    this.gender=this.agentpoliciesservice.getGender();

    let gendervalue: string = '';
    if(this.gender=="Féminin"){
      gendervalue=this.gender;
      this.myFormLifeViewSubscriber.patchValue({
      sexFormControl:gendervalue
    })
  }
  else if(this.gender=="Masculin"){
    gendervalue=this.gender;
    this.myFormLifeViewSubscriber.patchValue({
    sexFormControl:gendervalue
    })
  }

  editGender.newValue=this.myFormLifeViewSubscriber.value.sexFormControl;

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
    editIDCardNature.oldValue=this.myFormLifeViewSubscriber.value.idnatureFormControl;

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

    this.myFormLifeViewSubscriber.patchValue({
        idnatureFormControl:idcardvalue
    })

    editIDCardNature.newValue=this.myFormLifeViewSubscriber.value.idnatureFormControl;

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
    editMatrimonialStatus.oldValue=this.myFormLifeViewSubscriber.value.matrimonialFormControl;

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
    this.myFormLifeViewSubscriber.patchValue({
      matrimonialFormControl:matristatus
  })

    editMatrimonialStatus.newValue=this.myFormLifeViewSubscriber.value.matrimonialFormControl;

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
    editBank.oldValue=this.myFormLifeViewSubscriber.value.banknameFormControl;

    let dialogbox=this.dialog.open(PolicyMngpolicyViewlifesubsMdfyBankComponent);
    dialogbox.afterClosed().subscribe(data=>{
    let bank:string='';
    bank=this.agentpoliciesservice.getBank();
    this.myFormLifeViewSubscriber.patchValue({
      banknameFormControl:bank
    })
    editBank.newValue=this.myFormLifeViewSubscriber.value.banknameFormControl;

    this.subscriberInfo.push(editBank);
  })


  }

  fnSubscriberInfo(){
    this.agentpoliciesservice.setsubscriberlastname(this.myFormLifeViewSubscriber.value.lastnameFormControl);
    this.agentpoliciesservice.setsubscriberfirstname(this.myFormLifeViewSubscriber.value.firstnameFormControl);
    this.agentpoliciesservice.setDob(this.myFormLifeViewSubscriber.value.dobFormControl);
    this.agentpoliciesservice.setPlaceOfBirth(this.myFormLifeViewSubscriber.value.placeofbirthFormControl);
    this.agentpoliciesservice.setGender(this.myFormLifeViewSubscriber.value.sexFormControl);
    this.agentpoliciesservice.setIdnature(this.myFormLifeViewSubscriber.value.idnatureFormControl);
    this.agentpoliciesservice.setIdCardNo(this.myFormLifeViewSubscriber.value.idnumFormControl);
    this.agentpoliciesservice.setPhoneNo(this.myFormLifeViewSubscriber.value.phoneFormControl);
    this.agentpoliciesservice.setEmailId(this.myFormLifeViewSubscriber.value.emailFormControl);
    this.agentpoliciesservice.setGeographicalAddress(this.myFormLifeViewSubscriber.value.geoaddressFormControl);
    this.agentpoliciesservice.setPostalAddress(this.myFormLifeViewSubscriber.value.postaladdressFormControl);
    this.agentpoliciesservice.setMatrimonialstatus(this.myFormLifeViewSubscriber.value.matrimonialFormControl);
    this.agentpoliciesservice.setStructure(this.myFormLifeViewSubscriber.value.structureFormControl);
    this.agentpoliciesservice.setProfession(this.myFormLifeViewSubscriber.value.professionFormControl);
    this.agentpoliciesservice.setBank(this.myFormLifeViewSubscriber.value.banknameFormControl);
    this.agentpoliciesservice.setAgency(this.myFormLifeViewSubscriber.value.agencyFormControl);
    this.agentpoliciesservice.setBankAccID2(this.myFormLifeViewSubscriber.value.bankaccidFormControl);

    this.editContractReq=JSON.parse(this.updateservice.g_fnGetViewLifeReq());


    // this.subscriberInfo.splice(this.subscriberInfo.findIndex(x=>x.newValue===''),1);

    this.editContractReq.subscriberChangeInfoList=this.subscriberInfo;

    this.updateservice.g_fnSetViewLifeReq(JSON.stringify(this.editContractReq));
    console.log("req2",this.editContractReq);

  }


}


