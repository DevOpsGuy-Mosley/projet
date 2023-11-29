import { ProfilePolicyResp } from "&app/agent-modules/models/AgentPoliciesDS";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { DatePipe } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormControl } from "@angular/forms";
import { MatDialogRef } from "@angular/material/dialog";

@Component({
  selector: "app-policy-mngpolicy-viewauto-cont-modify",
  templateUrl: "./policy-mngpolicy-viewauto-cont-modify.component.html",
  styleUrls: ["./policy-mngpolicy-viewauto-cont-modify.component.scss"],
})
export class PolicyMngpolicyViewautoContModifyComponent implements OnInit {
  hideRequired = true;
  guranteesub = true;
  duratncontrt = true;
  optionsub = true;
  guaranteechangeselection = "";
  profilePolicyResp: ProfilePolicyResp;

  constructor(
    private formBuilder: FormBuilder,
    public datepipe: DatePipe,
    private dialog: MatDialogRef<any>,
    private agentpoliciesservice: AgentpoliciesServiceService
  ) {}
  fgContractModify = this.formBuilder.group({
    ddnOption: new FormControl(""),
    ddnDurationOfContract: new FormControl(""),
    txtEffectiveDate: new FormControl(""),
    ddnGuaranteeChange: new FormControl(""),
    ddnGuarantees: new FormControl(""),
  });

  ngOnInit(): void {
    this.profilePolicyResp =
      this.agentpoliciesservice.getCustomerPolicyDetails();

    this.optionsub = JSON.parse(sessionStorage.getItem("optionsub") || "");
    console.log("optionsub", this.optionsub);
    this.duratncontrt = JSON.parse(
      sessionStorage.getItem("duratncontrt") || ""
    );
    console.log("duratncontrt", this.duratncontrt);
    this.guranteesub = JSON.parse(sessionStorage.getItem("guranteesub") || "");
    console.log("guranteesub", this.guranteesub);

    this.fgContractModify.patchValue({
      ddnOption: this.profilePolicyResp.nonLifeMotorPolicies.formula,
      ddnDurationOfContract:
        this.profilePolicyResp.nonLifeMotorPolicies.durationOfContribution,
    });

    this.profilePolicyResp.nonLifeMotorPolicies.mandatoryGuarantes.forEach(
      element => {
        const guarantee = element.garantie;
        const k = guarantee.split(",");
        this.fgContractModify.patchValue({
          ddnGuarantees: k,
        });
      }
    );
    if (this.profilePolicyResp.nonLifeMotorPolicies.dateOfEffect) {
      this.fgContractModify.patchValue({
        txtEffectiveDate: this.datepipe.transform(
          this.profilePolicyResp.nonLifeMotorPolicies.dateOfEffect,
          "dd-MM-yyyy"
        ),
      });
    }
  }

  btnCancel() {
    this.dialog.close(PolicyMngpolicyViewautoContModifyComponent);
  }
  btnUpdate() {
    this.agentpoliciesservice.setoptionsubscribed(
      this.fgContractModify.value.ddnOption
    );
    this.agentpoliciesservice.setguarantee(
      this.fgContractModify.value.ddnGuarantees
    );
    this.agentpoliciesservice.setContractduration(
      this.fgContractModify.value.ddnDurationOfContract
    );
    this.dialog.close(PolicyMngpolicyViewautoContModifyComponent);
  }

  guaranteeChangeSelection(value: string) {
    this.guaranteechangeselection = value;
  }
}
