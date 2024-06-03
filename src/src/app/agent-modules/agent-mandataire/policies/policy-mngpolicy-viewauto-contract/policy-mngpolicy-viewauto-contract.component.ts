import { CurrencyPipe, DatePipe } from "@angular/common";
<<<<<<< HEAD:src/src/app/agent-modules/agent-mandataire/policies/policy-mngpolicy-viewauto-contract/policy-mngpolicy-viewauto-contract.component.ts
import { Component, Input, OnChanges, SimpleChanges } from "@angular/core";
import { FormBuilder, FormControl, FormGroup } from "@angular/forms";
import { MatDialog } from "@angular/material/dialog";
=======
import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormControl } from "@angular/forms";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
>>>>>>> a1d6890c (refactor(update-to-15): updated angular 14 to 15):src/src/app/agent-modules/policies/policy-mngpolicy-viewauto-contract/policy-mngpolicy-viewauto-contract.component.ts
import { PolicyMngpolicyViewautoContModifyComponent } from "../policy-mngpolicy-viewauto-cont-modify/policy-mngpolicy-viewauto-cont-modify.component";
import { ProfilePolicyResp } from "&app/agent-modules/models/AgentPoliciesDS";
import {
  EditContactChangeInfo,
  EditContractCustDtls,
  EditAutoContractRequestInfo,
} from "&app/agent-modules/models/PolicyUpate";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { PolicyUpdateServiceService } from "&app/agent-modules/services/policy-update-service.service";

@Component({
  selector: "app-policy-mngpolicy-viewauto-contract",
  templateUrl: "./policy-mngpolicy-viewauto-contract.component.html",
  styleUrls: ["./policy-mngpolicy-viewauto-contract.component.scss"],
})
export class PolicyMngpolicyViewautoContractComponent implements OnChanges {
  @Input() profilePolicyResp: ProfilePolicyResp;
  @Input() managerViewMotoSteperForms: FormGroup;

  hideRequired = true;
  option = true;

  guarantee = true;
  guranteesub = true;
  duratncontrt = true;
  optionsub = true;
  Contractduration: string;
  guaranteeSubscribed: string;
  optionSubscribed: string;

  contactinfo: EditContactChangeInfo[] = [];
  editContractCustDtls: EditContractCustDtls = {
    eMail: "",
    name: "",
    phoneNumber: "",
  };
  editAutoReq: EditAutoContractRequestInfo = {
    custemerMail: "",
    customerDtls: this.editContractCustDtls,
    policyNo: "",
    productType: "",
    sLACategory: 0,
    files: [],
    subscriberChangeInfoList: [],
    vehicleChangeInfoList: [],
    contratDurationChangeInfo: [],
  };

  formContractInfo = this.formBuilder.group({
    txtInsurer: new FormControl(""),
    txtContractNumber: new FormControl(""),
    txtProductName: new FormControl(""),
    txtOptionSubscribed: new FormControl(""),
    txtFormulaAmount: new FormControl(""),
    txtEffectiveDate: new FormControl(""),
    txtDurationOfTheContract: new FormControl(""),
    txtGuarantees: new FormControl(""),
    txtAssistanceFormula: new FormControl(""),
    txtVehicleEquivalent: new FormControl(""),
  });

  constructor(
    private dialog: MatDialog,
    public datepipe: DatePipe,
    private updateservice: PolicyUpdateServiceService,
    private formBuilder: FormBuilder,
    private agentpoliciesservice: AgentpoliciesServiceService,
    private currencypipe: CurrencyPipe,
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    this.profilePolicyResp = changes.profilePolicyResp.currentValue;

    if (this.profilePolicyResp?.nonLifeMotorPolicies?.dateOfEffect) {
      this.formContractInfo.patchValue({
        txtEffectiveDate: this.datepipe.transform(
          this.profilePolicyResp?.nonLifeMotorPolicies?.dateOfEffect,
          "dd-MM-yyyy",
        ),
      });
    }

    if (this.profilePolicyResp?.nonLifeMotorPolicies?.totalPremiumTobePaid) {
      this.formContractInfo.patchValue(
        {
          txtFormulaAmount: this.currencypipe.transform(
            this.profilePolicyResp?.nonLifeMotorPolicies?.totalPremiumTobePaid
              .toString()
              .replace(/\D/g, "")
              .replace(/^ +/, ""),
            "CAD",
            "",
            "1.0-0",
            "fr",
          ),
        },
        { emitEvent: false },
      );
    }

    this.formContractInfo.patchValue({
      txtInsurer: "Allianz",
      txtContractNumber:
        this.profilePolicyResp?.nonLifeMotorPolicies?.contractNumber,
      txtProductName:
        this.profilePolicyResp?.nonLifeMotorPolicies?.product.label,
      txtOptionSubscribed:
        this.profilePolicyResp?.nonLifeMotorPolicies?.formula,
      txtDurationOfTheContract:
        this.profilePolicyResp?.nonLifeMotorPolicies?.durationOfContribution.toString(),
      txtAssistanceFormula:
        this.profilePolicyResp?.nonLifeMotorPolicies?.annexe.assistance,
      txtVehicleEquivalent: "No",
    });

    this.profilePolicyResp?.nonLifeMotorPolicies?.mandatoryGuarantes.forEach(
      (element) => {
        const guarantee = element.garantie;
        const k = guarantee.split(",");
        this.formContractInfo.patchValue({
          txtGuarantees: k as unknown as string,
        });
      },
    );
  }

  onGuaranteeModify(garante: boolean) {
    this.guranteesub = !garante;
    this.optionsub = true;
    this.duratncontrt = true;

    sessionStorage.setItem("duratncontrt", JSON.stringify(this.duratncontrt));
    sessionStorage.setItem("optionsub", JSON.stringify(this.optionsub));
    sessionStorage.setItem("guranteesub", JSON.stringify(this.guranteesub));

    const editGuarantee: EditContactChangeInfo = {
      changeHead: "",
      oldValue: "",
      newValue: "",
    };

    editGuarantee.changeHead = "Guarantee Subscribed";
    if (this.formContractInfo.value.txtGuarantees === "") {
      editGuarantee.oldValue = "0";
    } else {
      this.profilePolicyResp?.nonLifeMotorPolicies?.mandatoryGuarantes.forEach(
        (element) => {
          const guarantee = element.garantie;
          const k = guarantee.split(",");
          editGuarantee.oldValue = k.toString();
        },
      );
    }

    const dialogbox = this.dialog.open(
      PolicyMngpolicyViewautoContModifyComponent,
      {
        height: "40%",
        width: "60%",
      },
    );

    dialogbox.afterClosed().subscribe(() => {
      this.guaranteeSubscribed = this.agentpoliciesservice.getguarantee();

      this.formContractInfo.patchValue({
        txtGuarantees: this.guaranteeSubscribed,
      });

      editGuarantee.newValue = this.formContractInfo.value.txtGuarantees;
      this.contactinfo.push(editGuarantee);
    });
  }
  onOptionModify(data: boolean) {
    this.optionsub = !data;
    this.duratncontrt = true;
    this.guranteesub = true;

    sessionStorage.setItem("duratncontrt", JSON.stringify(this.duratncontrt));
    sessionStorage.setItem("optionsub", JSON.stringify(this.optionsub));
    sessionStorage.setItem("guranteesub", JSON.stringify(this.guranteesub));

    const editOptionSubscribed: EditContactChangeInfo = {
      changeHead: "",
      oldValue: "",
      newValue: "",
    };

    editOptionSubscribed.changeHead = "Option Subscribed";
    if (this.formContractInfo.value.txtOptionSubscribed === "") {
      editOptionSubscribed.oldValue = "0";
    } else {
      editOptionSubscribed.oldValue =
        this.formContractInfo.value.txtOptionSubscribed;
    }

    const dialogbox = this.dialog.open(
      PolicyMngpolicyViewautoContModifyComponent,
      {
        height: "40%",
        width: "60%",
      },
    );

    dialogbox.afterClosed().subscribe(() => {
      this.optionSubscribed = this.agentpoliciesservice.getoptionsubscribed();

      this.formContractInfo.patchValue({
        txtOptionSubscribed: this.optionSubscribed,
      });

      editOptionSubscribed.newValue =
        this.formContractInfo.value.txtOptionSubscribed;
      this.contactinfo.push(editOptionSubscribed);
    });
  }

  onDurationContractModify(contrtduratn: boolean) {
    this.duratncontrt = !contrtduratn;
    this.optionsub = true;
    this.guranteesub = true;

    sessionStorage.setItem("duratncontrt", JSON.stringify(this.duratncontrt));
    sessionStorage.setItem("optionsub", JSON.stringify(this.optionsub));
    sessionStorage.setItem("guranteesub", JSON.stringify(this.guranteesub));

    const editContractDuration: EditContactChangeInfo = {
      changeHead: "",
      oldValue: "",
      newValue: "",
    };

    editContractDuration.changeHead = "Duration Of Contract";
    if (this.formContractInfo.value.txtDurationOfTheContract === "") {
      editContractDuration.oldValue = "0";
    } else {
      editContractDuration.oldValue =
        this.formContractInfo.value.txtDurationOfTheContract;
    }

    const dialogbox = this.dialog.open(
      PolicyMngpolicyViewautoContModifyComponent,
      {
        height: "40%",
        width: "60%",
      },
    );

    dialogbox.afterClosed().subscribe(() => {
      this.Contractduration = this.agentpoliciesservice.getContractduration();

      this.formContractInfo.patchValue({
        txtDurationOfTheContract: this.Contractduration,
      });

      editContractDuration.newValue =
        this.formContractInfo.value.txtDurationOfTheContract;
      this.contactinfo.push(editContractDuration);
    });

    // oldValue: JSON.stringify(this.profilePolicyResp?.nonLifeMotorPolicies?.durationOfContribution)
  }

  fnContractInfo() {
    this.agentpoliciesservice.setguarantee(
      this.formContractInfo.value.txtGuarantees,
    );
    this.agentpoliciesservice.setoptionsubscribed(
      this.formContractInfo.value.txtOptionSubscribed,
    );
    this.agentpoliciesservice.setdurationofcontract(
      Number(this.formContractInfo.value.txtDurationOfTheContract),
    );

    this.editAutoReq.contratDurationChangeInfo = this.contactinfo;
    this.updateservice.g_fnSetViewAutoReq(JSON.stringify(this.editAutoReq));
    console.log("req1", this.editAutoReq);
  }
}
