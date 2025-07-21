import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormControl, FormGroup } from "@angular/forms";
import { PolicyMngpolicyViewvhclModifyComponent } from "../policy-mngpolicy-viewvhcl-modify/policy-mngpolicy-viewvhcl-modify.component";
import { ProfilePolicyResp } from "&app/agent-modules/models/AgentPoliciesDS";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { MatDialog } from "@angular/material/dialog";

@Component({
  selector: "app-policy-mngpolicy-viewvhcl",
  templateUrl: "./policy-mngpolicy-viewvhcl.component.html",
  styleUrls: ["./policy-mngpolicy-viewvhcl.component.scss"],
})
export class PolicyMngpolicyViewvhclComponent implements OnInit {
  hideRequired = true;

  profilePolicyResp: ProfilePolicyResp;
  contractnum: string;

  myFormViewVehicle: FormGroup;
  constructor(
    private formBuilder: FormBuilder,
    private dialog: MatDialog,
    private agentpoliciesservice: AgentpoliciesServiceService,
  ) {}

  ngOnInit() {
    this.handleFormViewVehicle();
    this.profilePolicyResp =
      this.agentpoliciesservice.getCustomerPolicyDetails();
    this.myFormViewVehicle.patchValue({});
  }

  onModifyClick() {
    this.dialog.open(PolicyMngpolicyViewvhclModifyComponent);
  }

  handleFormViewVehicle() {
    this.myFormViewVehicle = this.formBuilder.group({
      markeFormControl: new FormControl(""),
      modelFormControl: new FormControl(""),
      regnumFormControl: new FormControl(""),
      taxpowerFormControl: new FormControl(""),
      fuelFormControl: new FormControl(""),
      numofseatsFormControl: new FormControl(""),
      newvalueFormControl: new FormControl(""),
      marketvalueFormControl: new FormControl(""),
    });
  }
}
