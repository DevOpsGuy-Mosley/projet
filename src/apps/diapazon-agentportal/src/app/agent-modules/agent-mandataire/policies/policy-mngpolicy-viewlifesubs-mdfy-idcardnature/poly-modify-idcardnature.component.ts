import { translateCalendar } from "&app/@core/utils/translate-calendar";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { Component, Inject } from "@angular/core";
import { FormBuilder, FormControl, FormGroup } from "@angular/forms";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
import { MatDialogRef } from "@angular/material/dialog";

@Component({
  selector: "app-policy-mngpolicy-viewlifesubs-mdfy-idcardnature",
  templateUrl:
    "./policy-mngpolicy-viewlifesubs-mdfy-idcardnature.component.html",
  styleUrls: [
    "./policy-mngpolicy-viewlifesubs-mdfy-idcardnature.component.scss",
  ],
})
export class PolicyMngpolicyViewlifesubsMdfyIdcardnatureComponent {
  formModifyIDCardNature: FormGroup;

  hideRequired = true;

  constructor(
    private formBuilder: FormBuilder,
    private dialog: MatDialogRef<unknown>,
    private agentpoliciesservice: AgentpoliciesServiceService,
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    this.handleFormModifyIDCardNature();
    translateCalendar(this._locale, this._adapter);
  }

  btnUpdate() {
    this.agentpoliciesservice.setIdnature(
      this.formModifyIDCardNature.value.ddnIDCardNature,
    );
    this.dialog.close(PolicyMngpolicyViewlifesubsMdfyIdcardnatureComponent);
  }

  btnCancel() {
    this.dialog.close(PolicyMngpolicyViewlifesubsMdfyIdcardnatureComponent);
  }

  handleFormModifyIDCardNature() {
    this.formModifyIDCardNature = this.formBuilder.group({
      ddnIDCardNature: new FormControl(""),
    });
  }
}
