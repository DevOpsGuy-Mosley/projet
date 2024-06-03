import { translateCalendar } from "&app/@core/utils/translate-calendar";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { Component, Inject } from "@angular/core";
import { FormBuilder, FormControl } from "@angular/forms";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
import { MatLegacyDialogRef as MatDialogRef } from "@angular/material/legacy-dialog";

@Component({
  selector: "app-policy-mngpolicy-viewlifesubs-mdfy-gender",
  templateUrl: "./policy-mngpolicy-viewlifesubs-mdfy-gender.component.html",
  styleUrls: ["./policy-mngpolicy-viewlifesubs-mdfy-gender.component.scss"],
})
export class PolicyMngpolicyViewlifesubsMdfyGenderComponent {
  hideRequired = true;

  formModifyGender = this.formBuilder.group({
    ddnSex: new FormControl(""),
  });

  constructor(
    private formBuilder: FormBuilder,
    private dialog: MatDialogRef<unknown>,
    private agentpoliciesservice: AgentpoliciesServiceService,
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    translateCalendar(this._locale, this._adapter);
  }

  btnCancel() {
    this.dialog.close(PolicyMngpolicyViewlifesubsMdfyGenderComponent);
  }

  btnUpdate() {
    this.agentpoliciesservice.setGender(this.formModifyGender.value.ddnSex);
    this.dialog.close(PolicyMngpolicyViewlifesubsMdfyGenderComponent);
  }
}
