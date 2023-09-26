import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { PolicyMngpolicyViewbenfAddpopupComponent } from '../policy-mngpolicy-viewbenf-addpopup/policy-mngpolicy-viewbenf-addpopup.component';
import { PolicyMngpolicyViewbenfEditpopupComponent } from '../policy-mngpolicy-viewbenf-editpopup/policy-mngpolicy-viewbenf-editpopup.component';
import { ProfilePolicyResp } from '&app/agent-modules/models/AgentPoliciesDS';
import { BeneficaryDetailsInfo, BeneficaryChangeInfo, EditContractCustDtls, EditAPAContractRequestInfo } from '&app/agent-modules/models/PolicyUpate';
import { AgentpoliciesServiceService } from '&app/agent-modules/services/agentpolicies-service.service';
import { PolicyUpdateServiceService } from '&app/agent-modules/services/policy-update-service.service';


@Component({
  selector: 'app-policy-mngpolicy-viewbenf',
  templateUrl: './policy-mngpolicy-viewbenf.component.html',
  styleUrls: ['./policy-mngpolicy-viewbenf.component.scss']
})
export class PolicyMngpolicyViewbenfComponent implements OnInit {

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

  count: number = 0;

  myFormInfoBenef = this.formBuilder.group({
    ddnbenficiary: new FormControl(''),
    txtbenficiary: new FormControl('')
  });

  type: boolean = true;

  contractNum: string = "";
  email: string = "";

  benfchange:boolean=false;
  legalbenf:any;

  legal:boolean=false;
  benfInfo:BeneficaryDetailsInfo[]=[]

  editApaReq:EditAPAContractRequestInfo={
    custemerMail: '',
    customerDtls: this.editContractCustDtls,
    policyNo: '',
    productType: '',
    sLACategory: 0,
    files: [],
    beneficaryInfo: this.beneficaryChangeInfo,
    insuredChangeInfoList: [],
    contractChangeInfoList: []
  }



  constructor(private formBuilder: FormBuilder,private dialog: MatDialog, private agentpoliciesservice: AgentpoliciesServiceService,private updateservice:PolicyUpdateServiceService) { }

  ngOnInit(): void {


    this.profilePolicyResp = this.agentpoliciesservice.getCustomerPolicyDetails();
    console.log("hhh",this.profilePolicyResp);

        this.profilePolicyResp.nonLifeMotorPolicies.beneficiary.forEach(element => {
          this.benef = element.percentageOfDistribution;
          console.log("percentage", this.benef);
          if (this.benef == 100) {
            this.add = false;
          }


        })

    if(this.profilePolicyResp.nonLifeMotorPolicies.beneficiary.length==0){
       this.myFormInfoBenef.patchValue({
      txtbenficiary:'Legal Beneficiary'

    })
    }
    else if (this.profilePolicyResp.nonLifeMotorPolicies.beneficiary.length!=0 && this.benef<=100){
      this.myFormInfoBenef.patchValue({
        txtbenficiary:'Add Beneficiary'

      })
    }


  }

  ngOnDestroy() {
    sessionStorage.removeItem('beneficiary');
  }

  btnDelete(firstname:string,lastname:string,email:string){

    this.editApaReq.beneficaryInfo.beneficaryChanged = true;
    this.editApaReq.beneficaryInfo.leagalBeneficary = false;

    this.benefInfo.forEach((element, index) => {
      if (element.firstName == firstname && element.lastName == lastname) this.benefInfo.splice(index, 1);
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

  AddBenefy(){

    this.editApaReq.beneficaryInfo.beneficaryChanged = true;
    let dialogRef = this.dialog.open(
      PolicyMngpolicyViewbenfAddpopupComponent
    );

    dialogRef.afterClosed().subscribe(() => {
      this.addbenf = true;

      this.benefInfo = JSON.parse(sessionStorage.getItem('beneficiary') || '');
      this.benfchange=JSON.parse(sessionStorage.getItem('beneficiarychange') || '');

      let beneficiarypercentage: number = 0;

        this.benefInfo.forEach(element=>{
          beneficiarypercentage=beneficiarypercentage + Number(element.percentage);
          })
         console.log("percent",beneficiarypercentage);

          if(beneficiarypercentage == 100){
            this.BeneficiaryEvent.emit(true);
            this.add=false;
           }
           else {
             this.BeneficiaryEvent.emit(false);
           }

    })
  }
  onbenefchange(value:string){

  this.benfchange = true;

  if (value == "LEGAL") {

    this.legalbenf = true;
    this.SelectBeneficiaryEvent.emit(true);
    this.addbenf = false;
    this.add=false;
  }

 else  if (value == "BENEFICIAIRE") {

  this.legalbenf = false;
  this.SelectBeneficiaryEvent.emit(false);
  console.log("1",this.editApaReq.beneficaryInfo.leagalBeneficary);
  console.log("1",this.editApaReq.beneficaryInfo.beneficaryChanged);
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
           tempbenefinfo.relationship=element.relationshipCode;
           tempbenefinfo.email=element.email;
           tempbenefinfo.phone=element.phone;
           this.benefInfo=[];
           this.benefInfo.push(tempbenefinfo);

        })
        console.log("benf", this.benefInfo);
        sessionStorage.setItem('beneficiary', JSON.stringify(this.benefInfo));

  }
  else if (value == "No Changes") {
    this.add=false;
    this.addbenf = false;
    this.SelectBeneficiaryEvent.emit(true);
    this.contractNum = this.agentpoliciesservice.getContractNum();
    this.email = sessionStorage.getItem('viewemail') || '';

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

 onModify(data:boolean){
  this.type=!data;

 }

 btnEdit(firstname: any, lastname: any, email: any){


  this.editApaReq.beneficaryInfo.beneficaryChanged = true;
  this.editApaReq.beneficaryInfo.leagalBeneficary = false;

  this.add=true;
  this.agentpoliciesservice.setEditFirstName(firstname);
  this.agentpoliciesservice.setEditLastName(lastname);
  this.agentpoliciesservice.setEditMail(email);

  let dialogRef = this.dialog.open(
    PolicyMngpolicyViewbenfEditpopupComponent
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


 fnBeneficiaryInfo(){

    this.editApaReq = JSON.parse(this.updateservice.g_fnGetViewApaReq());
    this.editApaReq.beneficaryInfo.beneficaryInfoChangeList = this.benefInfo;
    this.editApaReq.beneficaryInfo.beneficaryChanged = this.benfchange;
    this.editApaReq.beneficaryInfo.leagalBeneficary=this.legalbenf;
    this.updateservice.g_fnSetViewApaReq(JSON.stringify(this.editApaReq));
    console.log("req4", this.editApaReq);


 }

}
