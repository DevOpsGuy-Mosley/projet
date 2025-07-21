import { Component, OnInit, ViewChild } from "@angular/core";
import { MatStepper } from "@angular/material/stepper";
import { PolicyMngpolicyViewbenfComponent } from "../policy-mngpolicy-viewbenf/policy-mngpolicy-viewbenf.component";
import { PolicyMngpolicyViewcontComponent } from "../policy-mngpolicy-viewcont/policy-mngpolicy-viewcont.component";
import { PolicyMngpolicyViewinsComponent } from "../policy-mngpolicy-viewins/policy-mngpolicy-viewins.component";
import { PolicyMngpolicyViewsummaryComponent } from "../policy-mngpolicy-viewsummary/policy-mngpolicy-viewsummary.component";
import {
  ProfilePolicyReq,
  ProfilePolicyResp,
} from "&app/agent-modules/models/AgentPoliciesDS";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { UserService } from "&app/@core/services/user-service";
import { ActivatedRoute } from "@angular/router";
import { UserModule } from "&app/@shares/models";

@Component({
  selector: "app-policy-mngpolicy-viewstpr",
  templateUrl: "./policy-mngpolicy-viewstpr.component.html",
  styleUrls: ["./policy-mngpolicy-viewstpr.component.scss"],
})
export class PolicyMngpolicyViewstprComponent implements OnInit {
  @ViewChild("stepper") myStepper: MatStepper;
  @ViewChild(PolicyMngpolicyViewcontComponent)
  childPolicyMngpolicyViewcontComponent: PolicyMngpolicyViewcontComponent;
  @ViewChild(PolicyMngpolicyViewinsComponent)
  childPolicyMngpolicyViewinsComponent: PolicyMngpolicyViewinsComponent;
  @ViewChild(PolicyMngpolicyViewbenfComponent)
  childPolicyMngpolicyViewbenfComponent: PolicyMngpolicyViewbenfComponent;
  @ViewChild(PolicyMngpolicyViewsummaryComponent)
  childPolicyMngpolicyViewsummaryComponent: PolicyMngpolicyViewsummaryComponent;

  selectedIndex = 0;
  benificiaryvalidation = false;
  selectbeneficiary = true;

  profilePolicyReq: ProfilePolicyReq = {
    agentemail: "",
    customerEmail: "",
    contractNumber: "",
  };

  profilePolicyResp: ProfilePolicyResp;
  agentDtls: UserModule;
  contractNumber: string;

  constructor(
    private agentpoliciesservice: AgentpoliciesServiceService,
    private userService: UserService,
    private route: ActivatedRoute,
  ) {}

  ngOnInit() {
    this.agentDtls = this.userService.getUserInfos();
    this.getQueryParams();
    this.getCustomerPolicy();
  }

  getQueryParams() {
    this.route.params.subscribe((params) => {
      const { contractNumber, email } = params;
      this.profilePolicyReq.contractNumber = contractNumber;
      this.contractNumber = contractNumber;
      this.profilePolicyReq.customerEmail = email;
    });
  }

  getCustomerPolicy() {
    this.profilePolicyReq.agentemail = this.agentDtls.nameid;
    this.agentpoliciesservice
      .CustomerPolicy(this.profilePolicyReq)
      .subscribe((data) => {
        this.profilePolicyResp = data;
      });
  }

  stepperIndexChange(event: number) {
    setTimeout(() => {
      this.myStepper.selectedIndex = event;
    }, 1);
    console.log(event);
  }

  BeneficiaryValidation(event: boolean) {
    this.benificiaryvalidation = event;
  }
  SelectBeneficiary(event: boolean) {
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
