import { translateCalendar } from "&app/@core/utils/translate-calendar";
import { ProfilePolicyResp } from "&app/agent-modules/models/AgentPoliciesDS";
import { PolicyPeriodicity } from "&app/agent-modules/models/commonDS";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { CurrencyPipe } from "@angular/common";
import { Component, Inject, OnInit } from "@angular/core";
import { FormBuilder, FormControl, FormGroup } from "@angular/forms";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
import { MatDialogRef } from "@angular/material/dialog";

@Component({
  selector: "app-policy-mngpolicy-viewlifecont-mdfy-others",
  templateUrl: "./policy-mngpolicy-viewlifecont-mdfy-others.component.html",
  styleUrls: ["./policy-mngpolicy-viewlifecont-mdfy-others.component.scss"],
})
export class PolicyMngpolicyViewlifecontMdfyOthersComponent implements OnInit {
  deathcap = true;
  periodicityy = true;
  contribution = true;
  profilePolicyResp: ProfilePolicyResp;

  formModifyOthers: FormGroup;

  hideRequired = true;

  constructor(
    private formBuilder: FormBuilder,
    private dialog: MatDialogRef<unknown>,
    private agentpoliciesservice: AgentpoliciesServiceService,
    private currencypipe: CurrencyPipe,
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    this.handleformModifyOthers();
    translateCalendar(this._locale, this._adapter);
  }

  ngOnInit() {
    this.profilePolicyResp =
      this.agentpoliciesservice.getCustomerPolicyDetails();

    const deathcap = sessionStorage.getItem("deathcap");
    const contribution = sessionStorage.getItem("contribution");
    const periodicities = sessionStorage.getItem("periodicity");

    if (deathcap !== null) {
      this.deathcap = JSON.parse(deathcap);
    }

    if (contribution !== null) {
      this.contribution = JSON.parse(contribution);
    }

    if (periodicities) {
      this.periodicityy = JSON.parse(periodicities);
    }

    let periodicity = "";

    if (
      this.profilePolicyResp?.lifePolicies?.periodicity ==
      PolicyPeriodicity.MONTHLY
    ) {
      periodicity = "MONTHLY";
    } else if (
      this.profilePolicyResp?.lifePolicies?.periodicity ==
      PolicyPeriodicity.QUARTERLY
    ) {
      periodicity = "QUARTERLY";
    } else if (
      this.profilePolicyResp?.lifePolicies?.periodicity ==
      PolicyPeriodicity.BIANNUAL
    ) {
      periodicity = "BIANNUAL";
    } else if (
      this.profilePolicyResp?.lifePolicies?.periodicity ==
      PolicyPeriodicity.YEARLY
    ) {
      periodicity = "YEARLY";
    }

    this.formModifyOthers.valueChanges.subscribe((form) => {
      if (form.txtDeathCapital) {
        this.formModifyOthers.patchValue(
          {
            txtDeathCapital: this.currencypipe.transform(
              form.txtDeathCapital.replace(/\D/g, "").replace(/^ +/, ""),
              "CAD",
              "",
              "1.0-0",
              "fr",
            ),
          },
          { emitEvent: false },
        );
      }
    });

    this.formModifyOthers.valueChanges.subscribe((form) => {
      if (form.txtNewContribution) {
        this.formModifyOthers.patchValue(
          {
            txtNewContribution: this.currencypipe.transform(
              form.txtNewContribution.replace(/\D/g, "").replace(/^ +/, ""),
              "CAD",
              "",
              "1.0-0",
              "fr",
            ),
          },
          { emitEvent: false },
        );
      }
    });

    this.formModifyOthers.patchValue({
      txtOptionName: this.profilePolicyResp?.lifePolicies?.option.label,
      // txtDeathCapital: this.profilePolicyResp?.lifePolicies?.guaranteedCapital,
      txtContribution:
        this.profilePolicyResp?.lifePolicies?.durationOfContribution.toString(),
      txtEffectiveDate: this.profilePolicyResp?.lifePolicies?.dateOfEffect,
      // txtNewContribution:this.profilePolicyResp?.lifePolicies?.,
      ddnPeriodicity: periodicity,
    });
  }

  btnUpdate() {
    this.agentpoliciesservice.setDeathcapital(
      Number(this.formModifyOthers.value.txtDeathCapital),
    );
    this.agentpoliciesservice.setPeriodicity(
      this.formModifyOthers.value.ddnPeriodicity,
    );
    this.agentpoliciesservice.setNewcontribution(
      Number(this.formModifyOthers.value.txtNewContribution),
    );
    this.dialog.close(PolicyMngpolicyViewlifecontMdfyOthersComponent);
  }

  btnCancel() {
    this.dialog.close(PolicyMngpolicyViewlifecontMdfyOthersComponent);
  }

  handleformModifyOthers() {
    this.formModifyOthers = this.formBuilder.group({
      txtOptionName: new FormControl(""),
      txtDeathCapital: new FormControl(""),
      txtContribution: new FormControl(""),
      txtNewContribution: new FormControl(""),
      ddnPeriodicity: new FormControl(""),
      txtEffectiveDate: new FormControl(""),
    });
  }
}
