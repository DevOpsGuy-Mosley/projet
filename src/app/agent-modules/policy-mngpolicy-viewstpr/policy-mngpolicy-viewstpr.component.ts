import { Component, OnInit, ViewChild } from '@angular/core';
import { MatStepper } from '@angular/material/stepper';
import { AgentLoginResp } from 'src/app/Model/authModelDS';
import { ProfilePolicyReq, ProfilePolicyResp } from '../models/AgentPoliciesDS';
import { PolicyMngpolicyViewbenfComponent } from '../policy-mngpolicy-viewbenf/policy-mngpolicy-viewbenf.component';
import { PolicyMngpolicyViewcontComponent } from '../policy-mngpolicy-viewcont/policy-mngpolicy-viewcont.component';
import { PolicyMngpolicyViewinsComponent } from '../policy-mngpolicy-viewins/policy-mngpolicy-viewins.component';
import { PolicyMngpolicyViewsummaryComponent } from '../policy-mngpolicy-viewsummary/policy-mngpolicy-viewsummary.component';
import { AgentpoliciesServiceService } from '../services/agentpolicies-service.service';

@Component({
  selector: 'app-policy-mngpolicy-viewstpr',
  templateUrl: './policy-mngpolicy-viewstpr.component.html',
  styleUrls: ['./policy-mngpolicy-viewstpr.component.scss']
})
export class PolicyMngpolicyViewstprComponent implements OnInit {

  @ViewChild('stepper') myStepper: MatStepper;
  @ViewChild(PolicyMngpolicyViewcontComponent) childPolicyMngpolicyViewcontComponent:PolicyMngpolicyViewcontComponent;
  @ViewChild(PolicyMngpolicyViewinsComponent) childPolicyMngpolicyViewinsComponent:PolicyMngpolicyViewinsComponent;
  @ViewChild(PolicyMngpolicyViewbenfComponent) childPolicyMngpolicyViewbenfComponent:PolicyMngpolicyViewbenfComponent;
  @ViewChild(PolicyMngpolicyViewsummaryComponent) childPolicyMngpolicyViewsummaryComponent:PolicyMngpolicyViewsummaryComponent;

  selectedIndex = 0
  benificiaryvalidation:boolean=false;
  selectbeneficiary:boolean=true;

  profilePolicyResp:ProfilePolicyResp;
  constructor(private agentpoliciesservice: AgentpoliciesServiceService,) { }

  ngOnInit(): void {

     this.profilePolicyResp = this.agentpoliciesservice.getCustomerPolicyDetails();
console.log('ddd',this.profilePolicyResp);




  }

  stepperIndexChange(event:any){
    setTimeout(() => {this.myStepper.selectedIndex =event;}, 1);
    console.log(event);

}

BeneficiaryValidation(event:any){
  this.benificiaryvalidation=event;
}
SelectBeneficiary(event:any){
  this.selectbeneficiary=event;
}

btnContractInfo(){
if(this.childPolicyMngpolicyViewcontComponent){
  this.childPolicyMngpolicyViewcontComponent.fnContractInfo();
}
}


btnInsuredInfo(){
if(this.childPolicyMngpolicyViewinsComponent){
  this.childPolicyMngpolicyViewinsComponent.fnInsuredInfo();
}
}

btnBeneficiaryInfo(){
if(this.childPolicyMngpolicyViewbenfComponent){
  this.childPolicyMngpolicyViewbenfComponent.fnBeneficiaryInfo();
}
this.childPolicyMngpolicyViewsummaryComponent.onsteppernext();
}

btnSummarySubmit(){
if(this.childPolicyMngpolicyViewsummaryComponent){
  this.childPolicyMngpolicyViewsummaryComponent.fnSummarySubmit();
}
}

}
