import { AgentpoliciesServiceService } from '&app/agent-modules/services/agentpolicies-service.service';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-policy-mngpolicy-viewlifecont-mdfy-status',
  templateUrl: './policy-mngpolicy-viewlifecont-mdfy-status.component.html',
  styleUrls: ['./policy-mngpolicy-viewlifecont-mdfy-status.component.scss']
})
export class PolicyMngpolicyViewlifecontMdfyStatusComponent implements OnInit {

  hideRequired: boolean = true;

  formModifyStatus = this.formBuilder.group({
    txtDateOfResprise: new FormControl(''),
    txtSuspensionStartDate: new FormControl(''),
    txtSuspensionEndDate: new FormControl(''),
    txtEffectiveDate: new FormControl(''),
    txtReasonOfSuspension: new FormControl(''),
  });

  statusselection: string = "1";
  constructor(private formBuilder: FormBuilder, private dialog:MatDialogRef<any>,private agentpoliciesservice: AgentpoliciesServiceService) { }

  ngOnInit(): void {
  }

  onChange(value:any){
    this.statusselection = value.value;
   
  }

  btnUpdate(){
  
    this.agentpoliciesservice.setStatus(this.statusselection);
    console.log("lll",this.statusselection);
   this.dialog.close(PolicyMngpolicyViewlifecontMdfyStatusComponent);

  }

  btnCancel(){

    this.dialog.close(PolicyMngpolicyViewlifecontMdfyStatusComponent);
  }
}
