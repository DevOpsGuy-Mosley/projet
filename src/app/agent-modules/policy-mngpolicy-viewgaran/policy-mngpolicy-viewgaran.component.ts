import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ProfilePolicyResp } from '../models/AgentPoliciesDS';
import { PolicyMngpolicyViewgaranModifyComponent } from '../policy-mngpolicy-viewgaran-modify/policy-mngpolicy-viewgaran-modify.component';
import { AgentpoliciesServiceService } from '../services/agentpolicies-service.service';

@Component({
  selector: 'app-policy-mngpolicy-viewgaran',
  templateUrl: './policy-mngpolicy-viewgaran.component.html',
  styleUrls: ['./policy-mngpolicy-viewgaran.component.scss']
})
export class PolicyMngpolicyViewgaranComponent implements OnInit {

  hideRequired: boolean = true;
  profilePolicyResp:ProfilePolicyResp;
  
  contractnum: string;
  
  constructor(private formBuilder: FormBuilder,private dialog: MatDialog, private agentpoliciesservice: AgentpoliciesServiceService) { }

  myFormViewGarant = this.formBuilder.group({

  GarantFormControl: new FormControl('', [Validators.required],),
    FormulaFormControl: new FormControl('', [Validators.required],),
    EquvalntFormControl: new FormControl('', [Validators.required],),
   
    
  });
  ngOnInit(): void {

    this.profilePolicyResp = this.agentpoliciesservice.getCustomerPolicyDetails();

    

        this.myFormViewGarant.patchValue({
          GarantFormControl:this.profilePolicyResp.nonLifeMotorPolicies.motorGuaranteeFund,
          // FormulaFormControl: this.profilePolicyResp.nonLifeMotorPolicies.,
          // EquvalntFormControl: this.profilePolicyResp.nonLifeMotorPolicies.
        })
     
  }
  onModify(){
    this.dialog.open(
      PolicyMngpolicyViewgaranModifyComponent
    );
  }

}
