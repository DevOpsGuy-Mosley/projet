import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ProfilePolicyResp } from '../models/AgentPoliciesDS';
import { PolicyMngpolicyViewvhclModifyComponent } from '../policy-mngpolicy-viewvhcl-modify/policy-mngpolicy-viewvhcl-modify.component';
import { AgentpoliciesServiceService } from '../services/agentpolicies-service.service';

@Component({
  selector: 'app-policy-mngpolicy-viewvhcl',
  templateUrl: './policy-mngpolicy-viewvhcl.component.html',
  styleUrls: ['./policy-mngpolicy-viewvhcl.component.scss']
})
export class PolicyMngpolicyViewvhclComponent implements OnInit {

  hideRequired: boolean = true;

  profilePolicyResp:ProfilePolicyResp;
  contractnum: string;

  myFormViewVehicle = this.formBuilder.group({

    markeFormControl: new FormControl(''),
    modelFormControl: new FormControl(''),
    regnumFormControl: new FormControl(''),
    taxpowerFormControl: new FormControl(''),
    fuelFormControl: new FormControl(''),
    numofseatsFormControl: new FormControl(''),
    newvalueFormControl: new FormControl(''),
    marketvalueFormControl: new FormControl('')

  });


  constructor(private formBuilder: FormBuilder, private dialog: MatDialog,private agentpoliciesservice: AgentpoliciesServiceService) { }

  ngOnInit(): void {

    this.profilePolicyResp = this.agentpoliciesservice.getCustomerPolicyDetails();
    console.log("vijay",this.profilePolicyResp);

    // this.contractnum = this.agentpoliciesservice.getContractNum();
    // console.log("hi", this.contractnum);

    
      this.myFormViewVehicle.patchValue({
        // markeFormControl: 
        // modelFormControl: 
        // regnumFormControl: 
        // taxpowerFormControl: 
        // fuelFormControl: 
        // numofseatsFormControl: 
        // newvalueFormControl:
        // marketvalueFormControl:
      })
    
  }

  onModifyClick(){
    this.dialog.open(PolicyMngpolicyViewvhclModifyComponent)
  }

}
