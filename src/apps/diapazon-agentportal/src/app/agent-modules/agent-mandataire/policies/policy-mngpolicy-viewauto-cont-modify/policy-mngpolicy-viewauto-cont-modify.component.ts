import { translateCalendar } from "&app/@core/utils/translate-calendar";
import { ProfilePolicyResp } from "&app/agent-modules/models/AgentPoliciesDS";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { DatePipe } from "@angular/common";
import { Component, Inject, OnInit } from "@angular/core";
import { FormBuilder, FormControl, FormGroup } from "@angular/forms";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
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
  fgContractModify: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    public datepipe: DatePipe,
    private dialog: MatDialogRef<unknown>,
    private agentpoliciesservice: AgentpoliciesServiceService,
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    translateCalendar(this._locale, this._adapter);
  }

  ngOnInit() {
    this.handlefgContractModify();
    this.profilePolicyResp =
      this.agentpoliciesservice.getCustomerPolicyDetails();

    const optionsub = sessionStorage.getItem("optionsub");
    const duratncontrt = sessionStorage.getItem("duratncontrt");
    const guranteesub = sessionStorage.getItem("guranteesub");

    if (optionsub !== null) {
      this.optionsub = JSON.parse(optionsub);
    }

    if (duratncontrt !== null) {
      this.duratncontrt = JSON.parse(duratncontrt);
    }

    if (guranteesub !== null) {
      this.guranteesub = JSON.parse(guranteesub);
    }

    this.fgContractModify.patchValue({
      ddnOption: this.profilePolicyResp?.nonLifeMotorPolicies?.formula,
      ddnDurationOfContract:
        this.profilePolicyResp?.nonLifeMotorPolicies?.durationOfContribution.toString(),
    });

    this.profilePolicyResp?.nonLifeMotorPolicies?.mandatoryGuarantes.forEach(
      (element) => {
        const guarantee = element.garantie;
        const k = guarantee.split(",");
        this.fgContractModify.patchValue({
          ddnGuarantees: k as unknown as string,
        });
      },
    );
    if (this.profilePolicyResp?.nonLifeMotorPolicies?.dateOfEffect) {
      this.fgContractModify.patchValue({
        txtEffectiveDate: this.datepipe.transform(
          this.profilePolicyResp?.nonLifeMotorPolicies?.dateOfEffect,
          "dd-MM-yyyy",
        ),
      });
    }
  }

  btnCancel() {
    this.dialog.close(PolicyMngpolicyViewautoContModifyComponent);
  }
  btnUpdate() {
    this.agentpoliciesservice.setoptionsubscribed(
      this.fgContractModify.value.ddnOption,
    );
    this.agentpoliciesservice.setguarantee(
      this.fgContractModify.value.ddnGuarantees,
    );
    this.agentpoliciesservice.setContractduration(
      this.fgContractModify.value.ddnDurationOfContract,
    );
    this.dialog.close(PolicyMngpolicyViewautoContModifyComponent);
  }

  guaranteeChangeSelection(value: string) {
    this.guaranteechangeselection = value;
  }
  handlefgContractModify() {
    this.fgContractModify = this.formBuilder.group({
      ddnOption: new FormControl(""),
      ddnDurationOfContract: new FormControl(""),
      txtEffectiveDate: new FormControl(""),
      ddnGuaranteeChange: new FormControl(""),
      ddnGuarantees: new FormControl(""),
    });
  }
}
