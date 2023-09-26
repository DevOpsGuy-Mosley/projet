import { Component, OnInit, ViewChild } from '@angular/core';
import { MatStepper } from '@angular/material/stepper';
import { PolicyMngpolicyViewbenfComponent } from '../policy-mngpolicy-viewbenf/policy-mngpolicy-viewbenf.component';
import { PolicyMngpolicyViewcontComponent } from '../policy-mngpolicy-viewcont/policy-mngpolicy-viewcont.component';
import { PolicyMngpolicyViewinsComponent } from '../policy-mngpolicy-viewins/policy-mngpolicy-viewins.component';
import { PolicyMngpolicyViewsummaryComponent } from '../policy-mngpolicy-viewsummary/policy-mngpolicy-viewsummary.component';
import { ProfilePolicyResp } from '&app/agent-modules/models/AgentPoliciesDS';
import { AgentpoliciesServiceService } from '&app/agent-modules/services/agentpolicies-service.service';

@Component({
  selector: 'app-policy-mngpolicy-viewstpr',
  templateUrl: './policy-mngpolicy-viewstpr.component.html',
  styleUrls: ['./policy-mngpolicy-viewstpr.component.scss'],
})
export class PolicyMngpolicyViewstprComponent implements OnInit {
  @ViewChild('stepper') myStepper: MatStepper;
  @ViewChild(PolicyMngpolicyViewcontComponent)
  childPolicyMngpolicyViewcontComponent: PolicyMngpolicyViewcontComponent;
  @ViewChild(PolicyMngpolicyViewinsComponent)
  childPolicyMngpolicyViewinsComponent: PolicyMngpolicyViewinsComponent;
  @ViewChild(PolicyMngpolicyViewbenfComponent)
  childPolicyMngpolicyViewbenfComponent: PolicyMngpolicyViewbenfComponent;
  @ViewChild(PolicyMngpolicyViewsummaryComponent)
  childPolicyMngpolicyViewsummaryComponent: PolicyMngpolicyViewsummaryComponent;

  selectedIndex = 0;
  benificiaryvalidation: boolean = false;
  selectbeneficiary: boolean = true;

  profilePolicyResp: ProfilePolicyResp;
  constructor(private agentpoliciesservice: AgentpoliciesServiceService) {}

  ngOnInit(): void {
    this.profilePolicyResp =
      this.agentpoliciesservice.getCustomerPolicyDetails();
  }

  stepperIndexChange(event: any) {
    setTimeout(() => {
      this.myStepper.selectedIndex = event;
    }, 1);
    console.log(event);
  }

  BeneficiaryValidation(event: any) {
    this.benificiaryvalidation = event;
  }
  SelectBeneficiary(event: any) {
    this.selectbeneficiary = event;
  }

  btnContractInfo() {
    if (this.childPolicyMngpolicyViewcontComponent) {
      this.childPolicyMngpolicyViewcontComponent.fnContractInfo();
    }
  }

  btnInsuredInfo() {
    if (this.childPolicyMngpolicyViewinsComponent) {
      this.childPolicyMngpolicyViewinsComponent.fnInsuredInfo();
    }
  }

  btnBeneficiaryInfo() {
    if (this.childPolicyMngpolicyViewbenfComponent) {
      this.childPolicyMngpolicyViewbenfComponent.fnBeneficiaryInfo();
    }
    this.childPolicyMngpolicyViewsummaryComponent.onsteppernext();
  }

  btnSummarySubmit() {
    if (this.childPolicyMngpolicyViewsummaryComponent) {
      this.childPolicyMngpolicyViewsummaryComponent.fnSummarySubmit();
    }
  }
}
