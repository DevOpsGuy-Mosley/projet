import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { Component, OnInit } from "@angular/core";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import { MatDialogRef } from "@angular/material/dialog";

@Component({
  selector: "app-policy-mngpolicy-viewlifecont-mdfy",
  templateUrl: "./policy-mngpolicy-viewlifecont-mdfy.component.html",
  styleUrls: ["./policy-mngpolicy-viewlifecont-mdfy.component.scss"],
})
export class PolicyMngpolicyViewlifecontMdfyComponent implements OnInit {
  modifylabel: string;
  hideRequired = true;
  myFormModifyFormula: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    public dialogRef: MatDialogRef<unknown>,
    private agentpoliciesservice: AgentpoliciesServiceService,
  ) {}

  ngOnInit() {
    this.handleFormModifyFormula();
    this.modifylabel = this.agentpoliciesservice.getModifyId;
  }
  OnCancel() {
    this.dialogRef.close(PolicyMngpolicyViewlifecontMdfyComponent);
  }

  handleFormModifyFormula() {
    this.myFormModifyFormula = this.formBuilder.group({
      statusFormControl: new FormControl("", [Validators.required]),
      reasonFormControl: new FormControl("", [Validators.required]),
    });
  }
}
