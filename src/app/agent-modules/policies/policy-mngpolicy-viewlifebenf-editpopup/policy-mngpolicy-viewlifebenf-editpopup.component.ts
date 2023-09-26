import { ProfilePolicyResp } from '&app/agent-modules/models/AgentPoliciesDS';
import { BeneficaryDetailsInfo, BeneficaryChangeInfo, EditContractCustDtls, EditContractRequestInfo } from '&app/agent-modules/models/PolicyUpate';
import { AgentpoliciesServiceService } from '&app/agent-modules/services/agentpolicies-service.service';
import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-policy-mngpolicy-viewlifebenf-editpopup',
  templateUrl: './policy-mngpolicy-viewlifebenf-editpopup.component.html',
  styleUrls: ['./policy-mngpolicy-viewlifebenf-editpopup.component.scss']
})
export class PolicyMngpolicyViewlifebenfEditpopupComponent implements OnInit {

  hideRequired: boolean = true;
  benefInfo:BeneficaryDetailsInfo[]=[];
  benificiary:any
  beneficaryChangeInfo:BeneficaryChangeInfo={
    beneficaryChanged: false,
    leagalBeneficary: false,
    beneficaryInfoChangeList: this.benefInfo
  }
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
    insuredChangeInfoList: [],
    statusChangeInfoList: [],
    contribuitionChangeInfo: []
}
    profilePolicyResp: ProfilePolicyResp;
    mail:string='';
    firstname:string='';
    lastname:string='';

  FGEditBeneficiary = this.formBuilder.group({
    firstnameFormControl: new FormControl('', [Validators.required],),
    lastnameFormControl: new FormControl('', [Validators.required],),
    genderFormControl: new FormControl('', [Validators.required],),
    dobFormControl: new FormControl('', [Validators.required],),
    relationFormControl: new FormControl('', [Validators.required],),
    beneficyFormControl: new FormControl('', [Validators.required],),
    emailFormControl: new FormControl('', [Validators.required,Validators.email,]),
    phoneFormControl: new FormControl('', [Validators.required, Validators.pattern(("[0-9]\\d{9}"))]),
  });

  constructor(private formBuilder: FormBuilder,public dialogRef: MatDialogRef<any>,
    private agentpolicyservice:AgentpoliciesServiceService, private datepipe: DatePipe) { }

  ngOnInit(): void {

    this.firstname=this.agentpolicyservice.getEditFirstName();
    this.lastname=this.agentpolicyservice.getEditLastName();
    this.mail=this.agentpolicyservice.getEditMail();

    this.benefInfo = JSON.parse(sessionStorage.getItem('beneficiary') || '');
    console.log("benffff",this.profilePolicyResp);


  this.benefInfo.forEach(element =>{
    if(element.lastName==this.lastname && element.firstName==this.firstname){
     

    this.FGEditBeneficiary.patchValue({
      firstnameFormControl:element.firstName,
      lastnameFormControl:element.lastName ,
      dobFormControl: element.dob,
      relationFormControl:element.relationship ,
      beneficyFormControl: element.percentage,
      emailFormControl:element.email,
      phoneFormControl: element.phone,
    })
    if(element.gender==0){
      this.FGEditBeneficiary.patchValue({
        genderFormControl:'Masculin'
      })
    }
    else if(element.gender==1){
        this.FGEditBeneficiary.patchValue({
          genderFormControl:'Féminin'
        })
    

    }
  }
})
  
  }

  btnUpdate(){

    let tempbenefInfo:BeneficaryDetailsInfo={
      currntTickcout: '',
      firstName: '',
      lastName: '',
      gender: 0,
      percentage: '',
      dob: '',
      relationship: '',
      relationShipIndex: 0,
      beneficiaryType: '',
      email: '',
      phone: ''
    }

    this.benefInfo.forEach(element => {
      if(element.firstName == this.firstname && element.lastName==this.lastname){
        element.firstName = this.FGEditBeneficiary.value.firstnameFormControl;
        element.lastName = this.FGEditBeneficiary.value.lastnameFormControl;
       
        if(this.FGEditBeneficiary.value.genderFormControl=="Féminin"){
          element.gender = 1;
        }
        else if(this.FGEditBeneficiary.value.genderFormControl=="Masculin"){
          element.gender = 0;
        }
        element.relationship = this.FGEditBeneficiary.value.relationFormControl;
        element.percentage = this.FGEditBeneficiary.value.beneficyFormControl;
        element.email = this.FGEditBeneficiary.value.emailFormControl;
        element.phone = this.FGEditBeneficiary.value.phoneFormControl;

        let dOB:Date =this.FGEditBeneficiary.value.dobFormControl;
        element.dob=this.datepipe.transform(dOB,'dd-MM-yyyy')||'';

      }
    })

    sessionStorage.setItem('beneficiary', JSON.stringify(this.benefInfo));
    console.log("update1",this.benefInfo);
    this.dialogRef.close(PolicyMngpolicyViewlifebenfEditpopupComponent);

  }

  btnCancel(){
    this.dialogRef.close(PolicyMngpolicyViewlifebenfEditpopupComponent);
  }

}
