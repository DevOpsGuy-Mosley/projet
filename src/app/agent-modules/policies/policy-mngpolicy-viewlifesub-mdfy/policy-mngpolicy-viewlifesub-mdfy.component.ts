import { AgentpoliciesServiceService } from '&app/agent-modules/services/agentpolicies-service.service';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-policy-mngpolicy-viewlifesub-mdfy',
  templateUrl: './policy-mngpolicy-viewlifesub-mdfy.component.html',
  styleUrls: ['./policy-mngpolicy-viewlifesub-mdfy.component.scss']
})
export class PolicyMngpolicyViewlifesubMdfyComponent implements OnInit {
  modifylabel:string;
  hideRequired: boolean = true;
  myFormModifylastname = this.formBuilder.group({
    
    lastnameFormControl: new FormControl('', [Validators.required],),
    reasonFormControl: new FormControl('', [Validators.required],),
    
      
    });

  constructor(private formBuilder: FormBuilder,public dialogRef: MatDialogRef<any>,private agentpoliciesservice: AgentpoliciesServiceService) { }

  ngOnInit(): void {
    this.modifylabel= this.agentpoliciesservice.getModifyId;
  }

  OnCancel(){
    this.dialogRef.close(PolicyMngpolicyViewlifesubMdfyComponent);
  }

}
