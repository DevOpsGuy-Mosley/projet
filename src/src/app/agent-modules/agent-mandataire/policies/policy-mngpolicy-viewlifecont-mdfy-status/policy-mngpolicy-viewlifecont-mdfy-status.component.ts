import { translateCalendar } from "&app/@core/utils/translate-calendar";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { Component, Inject } from "@angular/core";
import { FormBuilder, FormControl } from "@angular/forms";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
import { MatLegacyDialogRef as MatDialogRef } from "@angular/material/legacy-dialog";

@Component({
  selector: "app-policy-mngpolicy-viewlifecont-mdfy-status",
  templateUrl: "./policy-mngpolicy-viewlifecont-mdfy-status.component.html",
  styleUrls: ["./policy-mngpolicy-viewlifecont-mdfy-status.component.scss"],
})
export class PolicyMngpolicyViewlifecontMdfyStatusComponent {
  hideRequired = true;

  formModifyStatus = this.formBuilder.group({
    txtDateOfResprise: new FormControl(""),
    txtSuspensionStartDate: new FormControl(""),
    txtSuspensionEndDate: new FormControl(""),
    txtEffectiveDate: new FormControl(""),
    txtReasonOfSuspension: new FormControl(""),
  });

  statusselection = "1";
  constructor(
    private formBuilder: FormBuilder,
    private dialog: MatDialogRef<unknown>,
    private agentpoliciesservice: AgentpoliciesServiceService,
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    translateCalendar(this._locale, this._adapter);
  }

  onChange(value: { value: string }) {
    this.statusselection = value.value;
  }

  btnUpdate() {
    this.agentpoliciesservice.setStatus(this.statusselection);
    this.dialog.close(PolicyMngpolicyViewlifecontMdfyStatusComponent);
  }

  btnCancel() {
    this.dialog.close(PolicyMngpolicyViewlifecontMdfyStatusComponent);
  }
}
