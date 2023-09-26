import { AgentpoliciesServiceService } from '&app/agent-modules/services/agentpolicies-service.service';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-policy-mngpolicy-viewlifeins-mdfy',
  templateUrl: './policy-mngpolicy-viewlifeins-mdfy.component.html',
  styleUrls: ['./policy-mngpolicy-viewlifeins-mdfy.component.scss']
})
export class PolicyMngpolicyViewlifeinsMdfyComponent implements OnInit {

  hideRequired: boolean = true;
  modifylabel:string;

  myFormModify = this.formBuilder.group({

    labelFormControl: new FormControl('', [Validators.required],),
    reasonFormControl: new FormControl('', [Validators.required],),


    });

  constructor(private formBuilder: FormBuilder,public dialogRef: MatDialogRef<any>,private agentpoliciesservice: AgentpoliciesServiceService) { }

  ngOnInit(): void {
    this.modifylabel= this.agentpoliciesservice.getModifyId;
  }

  OnCancel(){
    this.dialogRef.close(PolicyMngpolicyViewlifeinsMdfyComponent);
  }

  btnUpdate(){

  }


}
