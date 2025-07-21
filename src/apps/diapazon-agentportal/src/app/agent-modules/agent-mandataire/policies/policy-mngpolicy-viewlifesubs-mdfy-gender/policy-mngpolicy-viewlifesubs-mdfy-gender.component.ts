import { translateCalendar } from "&app/@core/utils/translate-calendar";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { Component, Inject } from "@angular/core";
import { FormBuilder, FormControl, FormGroup } from "@angular/forms";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
import { MatDialogRef } from "@angular/material/dialog";

@Component({
  selector: "app-policy-mngpolicy-viewlifesubs-mdfy-gender",
  templateUrl: "./policy-mngpolicy-viewlifesubs-mdfy-gender.component.html",
  styleUrls: ["./policy-mngpolicy-viewlifesubs-mdfy-gender.component.scss"],
})
export class PolicyMngpolicyViewlifesubsMdfyGenderComponent {
  hideRequired = true;

  formModifyGender: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private dialog: MatDialogRef<unknown>,
    private agentpoliciesservice: AgentpoliciesServiceService,
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    this.handleformModifyGender();
    translateCalendar(this._locale, this._adapter);
  }

  btnCancel() {
    this.dialog.close(PolicyMngpolicyViewlifesubsMdfyGenderComponent);
  }

  btnUpdate() {
    this.agentpoliciesservice.setGender(this.formModifyGender.value.ddnSex);
    this.dialog.close(PolicyMngpolicyViewlifesubsMdfyGenderComponent);
  }

  handleformModifyGender() {
    this.formModifyGender = this.formBuilder.group({
      ddnSex: new FormControl(""),
    });
  }
}
