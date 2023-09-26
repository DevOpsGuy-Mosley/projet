import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { RepresentativeAgentDto } from 'src/app/Model/authModelDS';
import { PolicyMngpolicyViewlifebenfAddpopupComponent } from '../policy-mngpolicy-viewlifebenf-addpopup/policy-mngpolicy-viewlifebenf-addpopup.component';
import { PolicyMngpolicyViewlifebenfEditpopupComponent } from '../policy-mngpolicy-viewlifebenf-editpopup/policy-mngpolicy-viewlifebenf-editpopup.component';
import { ProfilePolicyResp, ProfilePolicyReq } from '&app/agent-modules/models/AgentPoliciesDS';
import { BeneficaryDetailsInfo, BeneficaryChangeInfo, EditContractCustDtls, EditContractRequestInfo } from '&app/agent-modules/models/PolicyUpate';
import { AgentpoliciesServiceService } from '&app/agent-modules/services/agentpolicies-service.service';
import { PolicyUpdateServiceService } from '&app/agent-modules/services/policy-update-service.service';


@Component({
  selector: 'app-policy-mngpolicy-viewlifebenf',
  templateUrl: './policy-mngpolicy-viewlifebenf.component.html',
  styleUrls: ['./policy-mngpolicy-viewlifebenf.component.scss']
})
export class PolicyMngpolicyViewlifebenfComponent implements OnInit {
  @Output() BeneficiaryEvent = new EventEmitter<boolean>();
  @Output() SelectBeneficiaryEvent = new EventEmitter<boolean>();

  benef: number;
  add: boolean = false;
  addbenf: boolean = false;
  nochange: boolean = false;
  benefy: any;
  addbenfflag: boolean = false;
  ngSelect = "LEGAL";
  hideRequired: boolean = true;
  profilePolicyResp: ProfilePolicyResp;
  benefInfo: BeneficaryDetailsInfo[] = []
  beneficaryChangeInfo: BeneficaryChangeInfo = {
    beneficaryChanged: false,
    leagalBeneficary: false,
    beneficaryInfoChangeList: this.benefInfo
  }
  editContractCustDtls: EditContractCustDtls = {
    eMail: '',
    name: '',
    phoneNumber: ''
  }
  editContractReq: EditContractRequestInfo = {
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

  count: number = 0;

  myFormInfoBenef = this.formBuilder.group({
    ddnbenficiary: new FormControl(''),
    txtbenficiary: new FormControl('')
  });

  type: boolean = true;

  profilePolicyReq: ProfilePolicyReq = {
    agentemail: '',
    customerEmail: '',
    contractNumber: '',
  };

  agentDtls: RepresentativeAgentDto = {
    id: 0,
    codedp: '',
    nameagent: '',
    phone: '',
    email: '',
    typeAgent: '',
    active: false,
    nomPS: '',
    codeAgency: '',
  };

  contractNum: string = "";
  email: string = "";

  benfchange:any;
  legalbenf:any;
  constructor(private formBuilder: FormBuilder, private agentpoliciesservice: AgentpoliciesServiceService, private dialog: MatDialog, private updateservice: PolicyUpdateServiceService) { }

  ngOnInit(): void {


    this.profilePolicyResp = this.agentpoliciesservice.getCustomerPolicyDetails();
    console.log("hhh", this.profilePolicyResp);
    this.profilePolicyResp.lifePolicies.beneficiary.forEach(element => {
      this.benef = element.percentageOfDistribution;
 
      if (this.benef == 100) {
        this.add = false;
      }


    })

    if (this.profilePolicyResp.lifePolicies.beneficiary.length == 0) {
      this.myFormInfoBenef.patchValue({
        txtbenficiary: 'Legal Beneficiary'

      })
    }
    else if (this.profilePolicyResp.lifePolicies.beneficiary.length != 0 && this.benef <= 100) {
      this.myFormInfoBenef.patchValue({
        txtbenficiary: 'Add Beneficiary'

      })

      console.log("bnfinfo", this.benefInfo);



    }


  }

  ngOnDestroy() {
    sessionStorage.removeItem('beneficiary');
  }


  AddBenefy() {
    this.editContractReq.beneficaryInfo.beneficaryChanged = true;
    let dialogRef = this.dialog.open(
      PolicyMngpolicyViewlifebenfAddpopupComponent
    );

    dialogRef.afterClosed().subscribe(() => {
      this.addbenf = true;

      this.benefInfo = JSON.parse(sessionStorage.getItem('beneficiary') || '');
      this.benfchange=JSON.parse(sessionStorage.getItem('beneficiarychange') || '');

      let beneficiarypercentage: number = 0;

        this.benefInfo.forEach(element=>{
          beneficiarypercentage=beneficiarypercentage + Number(element.percentage);
          })

          if(beneficiarypercentage == 100){
            this.BeneficiaryEvent.emit(true);
            this.add=false;
           }
           else {
             this.BeneficiaryEvent.emit(false);
           }
    


    })



  }
  onbenefchange(value: string) {

    console.log("value",value);
    this.benfchange = true;

  if (value == "LEGAL") {

    this.legalbenf = true;
    this.SelectBeneficiaryEvent.emit(true);
    this.addbenf = false;
    this.add=false;
    this.nochange=false;
   

    }

   else  if (value == "BENEFICIAIRE") {
    this.legalbenf = false;
    this.SelectBeneficiaryEvent.emit(false);
      this.nochange = false;
      this.addbenf = true;
      this.add=true;


          this.profilePolicyResp.lifePolicies.beneficiary.forEach(element=>{
             let tempbenefinfo:BeneficaryDetailsInfo={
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

             tempbenefinfo.firstName=element.firstname;
             tempbenefinfo.lastName=element.lastname;
            
             if(element.gender=="FEMALE"){
              tempbenefinfo.gender=1;
             }
             else if(element.gender=="MALE"){
              tempbenefinfo.gender=0;
             }
             tempbenefinfo.percentage=JSON.stringify(element.percentageOfDistribution);
             tempbenefinfo.dob=element.birthdate;
            //  tempbenefinfo.relationship=element.relationshipCode;
             tempbenefinfo.email=element.email;
             tempbenefinfo.phone=element.phone;
             if(element.relationshipCode=='R001'){
              tempbenefinfo.relationship='Mére'
             }
             else if(element.relationshipCode=='R002'){
              tempbenefinfo.relationship='Pére'
             }
             else if(element.relationshipCode=='R003'){
              tempbenefinfo.relationship='Sœur'
             }
             else if(element.relationshipCode=='R004'){
              tempbenefinfo.relationship='Frère'
             }
             else if(element.relationshipCode=='R005'){
              tempbenefinfo.relationship='Tante'
             }
             else if(element.relationshipCode=='R006'){
              tempbenefinfo.relationship='Oncle'
             }
             else if(element.relationshipCode=='R007'){
              tempbenefinfo.relationship='Cousine'
             }
             else if(element.relationshipCode=='R008'){
              tempbenefinfo.relationship='Cousin'
             }
             else if(element.relationshipCode=='R009'){
              tempbenefinfo.relationship='Grand Mére'
             }
             else if(element.relationshipCode=='R010'){
              tempbenefinfo.relationship='Grand Pére'
             }
             else if(element.relationshipCode=='R011'){
              tempbenefinfo.relationship='Epouse'
             }
             else if(element.relationshipCode=='R012'){
              tempbenefinfo.relationship='Epoux'
             }
             else if(element.relationshipCode=='R013'){
              tempbenefinfo.relationship='Fille'
             }
             else if(element.relationshipCode=='R014'){
              tempbenefinfo.relationship='Fils'
             }
             else if(element.relationshipCode=='R015'){
              tempbenefinfo.relationship='Niéce'
             }
             else if(element.relationshipCode=='R016'){
              tempbenefinfo.relationship='Neveu'
             }
             else if(element.relationshipCode=='R017'){
              tempbenefinfo.relationship='Petite Fille'
             }
             else if(element.relationshipCode=='R018'){
              tempbenefinfo.relationship='Petit Fils'
             }
             else if(element.relationshipCode=='R019'){
              tempbenefinfo.relationship='Autre'
             }

             
                
             this.benefInfo=[];
             this.benefInfo.push(tempbenefinfo);

          })
          console.log("benf", this.benefInfo);
          sessionStorage.setItem('beneficiary', JSON.stringify(this.benefInfo));


    }
    else if (value == "No Changes") {
      this.add=false;
      this.legalbenf = false;
      this.addbenf = false;
      this.SelectBeneficiaryEvent.emit(true);
      
          this.benefy = this.profilePolicyResp.lifePolicies.beneficiary;
          console.log("benf", this.benefy);

      if (this.profilePolicyResp.lifePolicies.beneficiary.length == 0) {
        this.nochange = false;
      }
      else {
        this.nochange = true;
      }
    }
  }

  onModify(data: boolean) {
    this.type = !data;
  }

  btnEdit(firstname: any, lastname: any, email: any) {
    this.editContractReq.beneficaryInfo.beneficaryChanged = true;
    this.editContractReq.beneficaryInfo.leagalBeneficary = false;

    this.add=true;
    this.agentpoliciesservice.setEditFirstName(firstname);
    this.agentpoliciesservice.setEditLastName(lastname);
    this.agentpoliciesservice.setEditMail(email);

    let dialogRef = this.dialog.open(
      PolicyMngpolicyViewlifebenfEditpopupComponent
    );

    dialogRef.afterClosed().subscribe(() => {
      this.benefInfo = JSON.parse(sessionStorage.getItem('beneficiary') || '');
      let beneficiarypercentage: number = 0;

      this.benefInfo.forEach(element=>{
        beneficiarypercentage=beneficiarypercentage + Number(element.percentage);
        })

        if(beneficiarypercentage == 100){
          this.BeneficiaryEvent.emit(true);
          this.add=false;
         }
         else {
           this.BeneficiaryEvent.emit(false);
         }
    })


  }

  btnDelete(firstname: string, lastname: string, email: string) {
    this.editContractReq.beneficaryInfo.beneficaryChanged = true;
    this.editContractReq.beneficaryInfo.leagalBeneficary = false;
    
    this.benefInfo.forEach((element, index) => {
      if (element.firstName == firstname && element.lastName == lastname) {
        this.benefInfo.splice(index, 1);
      }
    });
   
    let beneficiarypercentage: number = 0;

      this.benefInfo.forEach(element=>{
        beneficiarypercentage=beneficiarypercentage + Number(element.percentage);
        })

        if(beneficiarypercentage == 100){
          this.BeneficiaryEvent.emit(true);
          this.add=false;
         }
         else {
           this.BeneficiaryEvent.emit(false);
           this.add=true;
         }
         sessionStorage.setItem('beneficiary',JSON.stringify(this.benefInfo));

  }

  fnBeneficiaryInfo() {


    this.editContractReq = JSON.parse(this.updateservice.g_fnGetViewLifeReq());
    this.editContractReq.beneficaryInfo.beneficaryInfoChangeList = this.benefInfo;
    this.editContractReq.beneficaryInfo.beneficaryChanged = this.benfchange;
    this.editContractReq.beneficaryInfo.leagalBeneficary=this.legalbenf;
    this.updateservice.g_fnSetViewLifeReq(JSON.stringify(this.editContractReq));
    console.log("req4", this.editContractReq);


  }

}
