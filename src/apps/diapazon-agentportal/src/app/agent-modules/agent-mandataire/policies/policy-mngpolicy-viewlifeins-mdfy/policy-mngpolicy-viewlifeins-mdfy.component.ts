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
  selector: "app-policy-mngpolicy-viewlifeins-mdfy",
  templateUrl: "./policy-mngpolicy-viewlifeins-mdfy.component.html",
  styleUrls: ["./policy-mngpolicy-viewlifeins-mdfy.component.scss"],
})
export class PolicyMngpolicyViewlifeinsMdfyComponent implements OnInit {
  hideRequired = true;
  modifylabel: string;

  myFormModify: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    public dialogRef: MatDialogRef<unknown>,
    private agentpoliciesservice: AgentpoliciesServiceService,
  ) {}

  ngOnInit() {
    this.handleFormModify();
    this.modifylabel = this.agentpoliciesservice.getModifyId;
  }

  OnCancel() {
    this.dialogRef.close(PolicyMngpolicyViewlifeinsMdfyComponent);
  }

  handleFormModify() {
    this.myFormModify = this.formBuilder.group({
      labelFormControl: new FormControl("", [Validators.required]),
      reasonFormControl: new FormControl("", [Validators.required]),
    });
  }
}
