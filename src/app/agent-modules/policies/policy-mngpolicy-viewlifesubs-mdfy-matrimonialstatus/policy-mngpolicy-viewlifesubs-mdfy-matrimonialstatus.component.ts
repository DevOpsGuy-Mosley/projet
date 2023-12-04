import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormControl } from "@angular/forms";
import { MatDialogRef } from "@angular/material/dialog";

@Component({
  selector: "app-policy-mngpolicy-viewlifesubs-mdfy-matrimonialstatus",
  templateUrl:
    "./policy-mngpolicy-viewlifesubs-mdfy-matrimonialstatus.component.html",
  styleUrls: [
    "./policy-mngpolicy-viewlifesubs-mdfy-matrimonialstatus.component.scss",
  ],
})
export class PolicyMngpolicyViewlifesubsMdfyMatrimonialstatusComponent {
  formModifyMatrimonialStatus = this.formBuilder.group({
    ddnMatrimonialStatus: new FormControl(""),
  });

  hideRequired = true;

  constructor(
    private formBuilder: FormBuilder,
    private dialog: MatDialogRef<any>,
    private agentpoliciesservice: AgentpoliciesServiceService
  ) {}

  btnUpdate() {
    this.agentpoliciesservice.setMatrimonialstatus(
      this.formModifyMatrimonialStatus.value.ddnMatrimonialStatus
    );
    this.dialog.close(
      PolicyMngpolicyViewlifesubsMdfyMatrimonialstatusComponent
    );
  }

  btnCancel() {
    this.dialog.close(
      PolicyMngpolicyViewlifesubsMdfyMatrimonialstatusComponent
    );
  }
}
