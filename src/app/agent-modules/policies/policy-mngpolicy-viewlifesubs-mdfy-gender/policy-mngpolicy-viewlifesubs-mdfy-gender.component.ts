import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { Component } from "@angular/core";
import { FormBuilder, FormControl } from "@angular/forms";
import { MatDialogRef } from "@angular/material/dialog";

@Component({
  selector: "app-policy-mngpolicy-viewlifesubs-mdfy-gender",
  templateUrl: "./policy-mngpolicy-viewlifesubs-mdfy-gender.component.html",
  styleUrls: ["./policy-mngpolicy-viewlifesubs-mdfy-gender.component.scss"],
})
export class PolicyMngpolicyViewlifesubsMdfyGenderComponent {
  hideRequired = true;

  formModifyGender = this.formBuilder.group({
    ddnSex: new FormControl(""),
  });
  constructor(
    private formBuilder: FormBuilder,
    private dialog: MatDialogRef<unknown>,
    private agentpoliciesservice: AgentpoliciesServiceService
  ) {}

  btnCancel() {
    this.dialog.close(PolicyMngpolicyViewlifesubsMdfyGenderComponent);
  }

  btnUpdate() {
    this.agentpoliciesservice.setGender(this.formModifyGender.value.ddnSex);
    this.dialog.close(PolicyMngpolicyViewlifesubsMdfyGenderComponent);
  }
}
