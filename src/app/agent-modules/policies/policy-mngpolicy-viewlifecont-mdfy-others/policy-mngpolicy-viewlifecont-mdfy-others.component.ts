import { ProfilePolicyResp } from "&app/agent-modules/models/AgentPoliciesDS";
import { PolicyPeriodicity } from "&app/agent-modules/models/commonDS";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { CurrencyPipe } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormControl } from "@angular/forms";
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
  formModifyOthers = this.formBuilder.group({
    txtOptionName: new FormControl(""),
    txtDeathCapital: new FormControl(""),
    txtContribution: new FormControl(""),
    txtNewContribution: new FormControl(""),
    ddnPeriodicity: new FormControl(""),
    txtEffectiveDate: new FormControl(""),
  });

  hideRequired = true;

  constructor(
    private formBuilder: FormBuilder,
    private dialog: MatDialogRef<unknown>,
    private agentpoliciesservice: AgentpoliciesServiceService,
    private currencypipe: CurrencyPipe
  ) {}

  ngOnInit() {
    this.profilePolicyResp =
      this.agentpoliciesservice.getCustomerPolicyDetails();

    console.log("vj1", this.profilePolicyResp);

    this.deathcap = JSON.parse(sessionStorage.getItem("deathcap") || "");
    console.log("deathcap", this.deathcap);
    this.contribution = JSON.parse(
      sessionStorage.getItem("contribution") || ""
    );
    console.log("contribution", this.contribution);
    this.periodicityy = JSON.parse(sessionStorage.getItem("periodicity") || "");
    console.log("periodicity", this.periodicityy);

    let periodicity = "";
    if (
      this.profilePolicyResp.lifePolicies.periodicity ==
      PolicyPeriodicity.MONTHLY
    ) {
      periodicity = "MONTHLY";
    } else if (
      this.profilePolicyResp.lifePolicies.periodicity ==
      PolicyPeriodicity.QUARTERLY
    ) {
      periodicity = "QUARTERLY";
    } else if (
      this.profilePolicyResp.lifePolicies.periodicity ==
      PolicyPeriodicity.BIANNUAL
    ) {
      periodicity = "BIANNUAL";
    } else if (
      this.profilePolicyResp.lifePolicies.periodicity ==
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
              "fr"
            ),
          },
          { emitEvent: false }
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
              "fr"
            ),
          },
          { emitEvent: false }
        );
      }
    });

    this.formModifyOthers.patchValue({
      txtOptionName: this.profilePolicyResp.lifePolicies.option.label,
      // txtDeathCapital: this.profilePolicyResp.lifePolicies.guaranteedCapital,
      txtContribution:
        this.profilePolicyResp.lifePolicies.durationOfContribution,
      txtEffectiveDate: this.profilePolicyResp.lifePolicies.dateOfEffect,
      // txtNewContribution:this.profilePolicyResp.lifePolicies.,
      ddnPeriodicity: periodicity,
    });
  }

  btnUpdate() {
    this.agentpoliciesservice.setDeathcapital(
      this.formModifyOthers.value.txtDeathCapital
    );
    this.agentpoliciesservice.setPeriodicity(
      this.formModifyOthers.value.ddnPeriodicity
    );
    this.agentpoliciesservice.setNewcontribution(
      this.formModifyOthers.value.txtNewContribution
    );
    this.dialog.close(PolicyMngpolicyViewlifecontMdfyOthersComponent);
  }

  btnCancel() {
    this.dialog.close(PolicyMngpolicyViewlifecontMdfyOthersComponent);
  }
}
