import { Component, OnInit, ViewChild } from '@angular/core';
import { MatStepper } from '@angular/material/stepper';
import { PolicyMngpolicyViewlifebenfComponent } from '../policy-mngpolicy-viewlifebenf/policy-mngpolicy-viewlifebenf.component';
import { PolicyMngpolicyViewlifecontComponent } from '../policy-mngpolicy-viewlifecont/policy-mngpolicy-viewlifecont.component';
import { PolicyMngpolicyViewlifeinsComponent } from '../policy-mngpolicy-viewlifeins/policy-mngpolicy-viewlifeins.component';
import { PolicyMngpolicyViewlifesubsComponent } from '../policy-mngpolicy-viewlifesubs/policy-mngpolicy-viewlifesubs.component';
import { PolicyMngpolicyViewlifesummaryComponent } from '../policy-mngpolicy-viewlifesummary/policy-mngpolicy-viewlifesummary.component';
import { ProfilePolicyResp } from '&app/agent-modules/models/AgentPoliciesDS';
import { AgentpoliciesServiceService } from '&app/agent-modules/services/agentpolicies-service.service';

@Component({
  selector: 'app-policy-mngpolicy-viewstpr-lifepolicy',
  templateUrl: './policy-mngpolicy-viewstpr-lifepolicy.component.html',
  styleUrls: ['./policy-mngpolicy-viewstpr-lifepolicy.component.scss']
})
export class PolicyMngpolicyViewstprLifepolicyComponent implements OnInit {

  @ViewChild('stepper') myStepper: MatStepper;
  @ViewChild(PolicyMngpolicyViewlifecontComponent) childPolicyMngpolicyViewlifecontComponent:PolicyMngpolicyViewlifecontComponent;
  @ViewChild(PolicyMngpolicyViewlifesubsComponent) childPolicyMngpolicyViewlifesubsComponent:PolicyMngpolicyViewlifesubsComponent;
  @ViewChild(PolicyMngpolicyViewlifeinsComponent) childPolicyMngpolicyViewlifeinsComponent:PolicyMngpolicyViewlifeinsComponent;
  @ViewChild(PolicyMngpolicyViewlifebenfComponent) childPolicyMngpolicyViewlifebenfComponent:PolicyMngpolicyViewlifebenfComponent;
  @ViewChild(PolicyMngpolicyViewlifesummaryComponent) childPolicyMngpolicyViewlifesummaryComponent:PolicyMngpolicyViewlifesummaryComponent;


  selectedIndex = 0;
  profilePolicyResp:ProfilePolicyResp;
  benificiaryvalidation:boolean=false;
  selectbeneficiary:boolean=true;

  constructor(private agentpoliciesservice: AgentpoliciesServiceService) { }

  ngOnInit(): void {

    // this.profilePolicyResp = this.agentpoliciesservice.getCustomerPolicyDetails();
    // console.log('ddd',this.profilePolicyResp);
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
if(this.childPolicyMngpolicyViewlifecontComponent){
  this.childPolicyMngpolicyViewlifecontComponent.fnContractInfo();
}
}

btnSubscriberInfo(){
  if(this.childPolicyMngpolicyViewlifesubsComponent){
    this.childPolicyMngpolicyViewlifesubsComponent.fnSubscriberInfo();
  }

}

btnInsurerInfo(){
if(this.childPolicyMngpolicyViewlifeinsComponent){
  this.childPolicyMngpolicyViewlifeinsComponent.fnInsurerInfo();
}
}

btnBeneficiaryInfo(){
if(this.childPolicyMngpolicyViewlifebenfComponent){
  this.childPolicyMngpolicyViewlifebenfComponent.fnBeneficiaryInfo();
}
this.childPolicyMngpolicyViewlifesummaryComponent.onsteppernext();
}

btnSummarySubmit(){
if(this.childPolicyMngpolicyViewlifesummaryComponent){
  this.childPolicyMngpolicyViewlifesummaryComponent.fnSummarySubmit();
}
}

}
