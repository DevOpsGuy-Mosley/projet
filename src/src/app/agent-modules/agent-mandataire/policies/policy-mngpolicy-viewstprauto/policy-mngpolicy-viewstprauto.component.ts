import { Component, OnInit, ViewChild } from "@angular/core";
import { MatStepper } from "@angular/material/stepper";
import { PolicyMngpolicyViewautoContractComponent } from "../policy-mngpolicy-viewauto-contract/policy-mngpolicy-viewauto-contract.component";
import { PolicyMngpolicyViewautoSubscriberComponent } from "../policy-mngpolicy-viewauto-subscriber/policy-mngpolicy-viewauto-subscriber.component";
import { PolicyMngpolicyViewautoSummaryComponent } from "../policy-mngpolicy-viewauto-summary/policy-mngpolicy-viewauto-summary.component";
import { PolicyMngpolicyViewautoVehicleComponent } from "../policy-mngpolicy-viewauto-vehicle/policy-mngpolicy-viewauto-vehicle.component";
import { UserService } from "&app/@core/services/user-service";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { ActivatedRoute } from "@angular/router";
import { UserModule } from "&app/@shares";
import { ProfilePolicyReq, ProfilePolicyResp } from "&app/agent-modules/models";

@Component({
  selector: "app-policy-mngpolicy-viewstprauto",
  templateUrl: "./policy-mngpolicy-viewstprauto.component.html",
  styleUrls: ["./policy-mngpolicy-viewstprauto.component.scss"],
})
export class PolicyMngpolicyViewstprautoComponent implements OnInit {
  @ViewChild("stepper") myStepper: MatStepper;

  @ViewChild(PolicyMngpolicyViewautoContractComponent)
  childPolicyMngpolicyViewautoContractComponent: PolicyMngpolicyViewautoContractComponent;
  @ViewChild(PolicyMngpolicyViewautoSubscriberComponent)
  childPolicyMngpolicyViewautoSubscriberComponent: PolicyMngpolicyViewautoSubscriberComponent;
  @ViewChild(PolicyMngpolicyViewautoVehicleComponent)
  childPolicyMngpolicyViewautoVehicleComponent: PolicyMngpolicyViewautoVehicleComponent;
  @ViewChild(PolicyMngpolicyViewautoSummaryComponent)
  childPolicyMngpolicyViewautoSummaryComponent: PolicyMngpolicyViewautoSummaryComponent;

  selectedIndex = 0;

  profilePolicyReq: ProfilePolicyReq = {
    agentemail: "",
    customerEmail: "",
    contractNumber: "",
  };

  agentDtls: UserModule;
  contractNumber: string;
  profilePolicyResp: ProfilePolicyResp;

  constructor(
    private agentpoliciesservice: AgentpoliciesServiceService,
    private userService: UserService,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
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
  }

  btnContractInfo() {
    if (this.childPolicyMngpolicyViewautoContractComponent) {
      this.childPolicyMngpolicyViewautoContractComponent.fnContractInfo();
    }
  }

  btnSubscriberInfo() {
    if (this.childPolicyMngpolicyViewautoSubscriberComponent) {
      this.childPolicyMngpolicyViewautoSubscriberComponent.fnSubscriberInfo();
    }
  }

  btnVehicleInfo() {
    if (this.childPolicyMngpolicyViewautoVehicleComponent) {
      this.childPolicyMngpolicyViewautoVehicleComponent.fnVehicleInfo();
    }

    this.childPolicyMngpolicyViewautoSummaryComponent.onsteppernext();
  }

  btnSummarySubmit() {
    if (this.childPolicyMngpolicyViewautoSummaryComponent) {
      this.childPolicyMngpolicyViewautoSummaryComponent.fnSummarySubmit();
    }
  }
}
