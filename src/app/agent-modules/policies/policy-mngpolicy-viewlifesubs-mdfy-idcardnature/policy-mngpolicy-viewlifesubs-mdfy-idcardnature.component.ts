import { AgentpoliciesServiceService } from '&app/agent-modules/services/agentpolicies-service.service';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-policy-mngpolicy-viewlifesubs-mdfy-idcardnature',
  templateUrl: './policy-mngpolicy-viewlifesubs-mdfy-idcardnature.component.html',
  styleUrls: ['./policy-mngpolicy-viewlifesubs-mdfy-idcardnature.component.scss']
})
export class PolicyMngpolicyViewlifesubsMdfyIdcardnatureComponent implements OnInit {

  formModifyIDCardNature = this.formBuilder.group({
    ddnIDCardNature: new FormControl(''),
  });

  hideRequired: boolean = true;

  constructor(private formBuilder: FormBuilder,private dialog:MatDialogRef<any>,private agentpoliciesservice: AgentpoliciesServiceService) { }

  ngOnInit(): void {
  }

  btnUpdate(){
    this.agentpoliciesservice.setIdnature(this.formModifyIDCardNature.value.ddnIDCardNature);
    this.dialog.close(PolicyMngpolicyViewlifesubsMdfyIdcardnatureComponent);
  }

  btnCancel(){
  this.dialog.close(PolicyMngpolicyViewlifesubsMdfyIdcardnatureComponent);
  }
}
