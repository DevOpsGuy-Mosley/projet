import { Component, OnInit, ViewChild } from '@angular/core';
import { MatStepper } from '@angular/material/stepper';
import { PolicyMngpolicyViewprotectaBenfComponent } from '../policy-mngpolicy-viewprotecta-benf/policy-mngpolicy-viewprotecta-benf.component';
import { PolicyMngpolicyViewprotectaContComponent } from '../policy-mngpolicy-viewprotecta-cont/policy-mngpolicy-viewprotecta-cont.component';
import { PolicyMngpolicyViewprotectaInsComponent } from '../policy-mngpolicy-viewprotecta-ins/policy-mngpolicy-viewprotecta-ins.component';
import { PolicyMngpolicyViewprotectaSubsComponent } from '../policy-mngpolicy-viewprotecta-subs/policy-mngpolicy-viewprotecta-subs.component';
import { PolicyMngpolicyViewprotectaSumryComponent } from '../policy-mngpolicy-viewprotecta-sumry/policy-mngpolicy-viewprotecta-sumry.component';
import { AgentpoliciesServiceService } from '&app/agent-modules/services/agentpolicies-service.service';

@Component({
  selector: 'app-policy-mngpolicy-viewstpr-protecta',
  templateUrl: './policy-mngpolicy-viewstpr-protecta.component.html',
  styleUrls: ['./policy-mngpolicy-viewstpr-protecta.component.scss']
})
export class PolicyMngpolicyViewstprProtectaComponent implements OnInit {

  @ViewChild('stepper') myStepper: MatStepper;
  @ViewChild(PolicyMngpolicyViewprotectaContComponent) childPolicyMngpolicyViewprotectaCont:PolicyMngpolicyViewprotectaContComponent;
  @ViewChild(PolicyMngpolicyViewprotectaSubsComponent) childPolicyMngpolicyViewprotectaSubs:PolicyMngpolicyViewprotectaSubsComponent;
  @ViewChild(PolicyMngpolicyViewprotectaInsComponent) childPolicyMngpolicyViewprotectaIns:PolicyMngpolicyViewprotectaInsComponent;
  @ViewChild(PolicyMngpolicyViewprotectaBenfComponent) childPolicyMngpolicyViewprotectaBenf:PolicyMngpolicyViewprotectaBenfComponent;
  @ViewChild(PolicyMngpolicyViewprotectaSumryComponent) childPolicyMngpolicyViewprotectaSumry:PolicyMngpolicyViewprotectaSumryComponent;


  selectedIndex = 0;
  benificiaryvalidation:boolean=false;
  selectbeneficiary:boolean=true;

  constructor(private agentpoliciesservice: AgentpoliciesServiceService) { }

  ngOnInit(): void {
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
if(this.childPolicyMngpolicyViewprotectaCont){
  this.childPolicyMngpolicyViewprotectaCont.fnContractInfo();
}
}

btnSubscriberInfo(){
  if(this.childPolicyMngpolicyViewprotectaSubs){
    this.childPolicyMngpolicyViewprotectaSubs.fnSubscriberInfo();
  }

}

btnInsurerInfo(){
if(this.childPolicyMngpolicyViewprotectaIns){
  this.childPolicyMngpolicyViewprotectaIns.fnInsurerInfo();
}
}

btnBeneficiaryInfo(){
if(this.childPolicyMngpolicyViewprotectaBenf){
  this.childPolicyMngpolicyViewprotectaBenf.fnBeneficiaryInfo();
}
this.childPolicyMngpolicyViewprotectaBenf.onsteppernext();
}

btnSummarySubmit(){
if(this.childPolicyMngpolicyViewprotectaSumry){
  this.childPolicyMngpolicyViewprotectaSumry.fnSummarySubmit();
}
}

}
