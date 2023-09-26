import { AgentpoliciesServiceService } from '&app/agent-modules/services/agentpolicies-service.service';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-policy-mngpolicy-share',
  templateUrl: './policy-mngpolicy-share.component.html',
  styleUrls: ['./policy-mngpolicy-share.component.scss'],
})
export class PolicyMngpolicyShareComponent implements OnInit {
  hideRequired: boolean = true;
  policynumber: string;

  constructor(
    public dialogRef: MatDialogRef<any>,
    private formBuilder: FormBuilder,
    private agentpoliciesservice: AgentpoliciesServiceService
  ) {}

  myFormShare = this.formBuilder.group({
    PayRecptFormControl: new FormControl(''),
    fromdateFormControl: new FormControl(''),
    TodateFormControl: new FormControl(''),
    PolicyFormControl: new FormControl(''),
    ClaimsormControl: new FormControl(''),
    PayScheduleFormControl: new FormControl(''),
    scheduleFormControl: new FormControl(''),
  });

  ngOnInit(): void {
    this.policynumber = this.agentpoliciesservice.getContractNum();
  }
  OnCancel() {
    this.dialogRef.close(PolicyMngpolicyShareComponent);
  }
}
