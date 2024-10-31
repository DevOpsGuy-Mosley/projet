import { translateCalendar } from "&app/@core/utils/translate-calendar";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { Component, Inject } from "@angular/core";
import { FormBuilder, FormControl, FormGroup } from "@angular/forms";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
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
  formModifyMatrimonialStatus: FormGroup;

  hideRequired = true;

  constructor(
    private formBuilder: FormBuilder,
    private dialog: MatDialogRef<unknown>,
    private agentpoliciesservice: AgentpoliciesServiceService,
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    this.handleFormModifyMatrimonialStatus();
    translateCalendar(this._locale, this._adapter);
  }

  btnUpdate() {
    this.agentpoliciesservice.setMatrimonialstatus(
      this.formModifyMatrimonialStatus.value.ddnMatrimonialStatus,
    );
    this.dialog.close(
      PolicyMngpolicyViewlifesubsMdfyMatrimonialstatusComponent,
    );
  }

  btnCancel() {
    this.dialog.close(
      PolicyMngpolicyViewlifesubsMdfyMatrimonialstatusComponent,
    );
  }

  handleFormModifyMatrimonialStatus() {
    this.formModifyMatrimonialStatus = this.formBuilder.group({
      ddnMatrimonialStatus: new FormControl(""),
    });
  }
}
