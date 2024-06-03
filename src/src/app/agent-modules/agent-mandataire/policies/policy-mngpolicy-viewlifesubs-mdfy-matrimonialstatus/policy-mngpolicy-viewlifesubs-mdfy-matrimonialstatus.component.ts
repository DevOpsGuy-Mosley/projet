import { translateCalendar } from "&app/@core/utils/translate-calendar";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { Component, Inject } from "@angular/core";
import { FormBuilder, FormControl } from "@angular/forms";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
import { MatLegacyDialogRef as MatDialogRef } from "@angular/material/legacy-dialog";

@Component({
  selector: "app-policy-mngpolicy-viewlifesubs-mdfy-matrimonialstatus",
  templateUrl:
    "./policy-mngpolicy-viewlifesubs-mdfy-matrimonialstatus.component.html",
  styleUrls: [
    "./policy-mngpolicy-viewlifesubs-mdfy-matrimonialstatus.component.scss",
  ],
})
export class PolicyMngpolicyViewlifesubsMdfyMatrimonialstatusComponent {
  formModifyMatrimonialStatus = this.formBuilder.group({
    ddnMatrimonialStatus: new FormControl(""),
  });

  hideRequired = true;

  constructor(
    private formBuilder: FormBuilder,
    private dialog: MatDialogRef<unknown>,
    private agentpoliciesservice: AgentpoliciesServiceService,
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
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
}
