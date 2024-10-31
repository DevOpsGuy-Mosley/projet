import { Component, OnInit } from "@angular/core";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import { PolicyMngpolicyViewgaranModifyComponent } from "../policy-mngpolicy-viewgaran-modify/policy-mngpolicy-viewgaran-modify.component";
import { ProfilePolicyResp } from "&app/agent-modules/models/AgentPoliciesDS";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { TranslationService } from "&app/@core/utils";
import { MatDialog } from "@angular/material/dialog";

@Component({
  selector: "app-policy-mngpolicy-viewgaran",
  templateUrl: "./policy-mngpolicy-viewgaran.component.html",
  styleUrls: ["./policy-mngpolicy-viewgaran.component.scss"],
})
export class PolicyMngpolicyViewgaranComponent implements OnInit {
  hideRequired = true;
  profilePolicyResp: ProfilePolicyResp;

  contractnum: string;

  myFormViewGarant: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private dialog: MatDialog,
    private agentpoliciesservice: AgentpoliciesServiceService,
    private translationService: TranslationService,
  ) {}

  ngOnInit() {
    this.handlemyFormViewGarant();
    this.translationService.handleTranslation();

    this.profilePolicyResp =
      this.agentpoliciesservice.getCustomerPolicyDetails();

    this.myFormViewGarant.patchValue({
      GarantFormControl:
        this.profilePolicyResp?.nonLifeMotorPolicies?.motorGuaranteeFund.toString(),
    });
  }
  onModify() {
    this.dialog.open(PolicyMngpolicyViewgaranModifyComponent);
  }

  handlemyFormViewGarant() {
    this.myFormViewGarant = this.formBuilder.group({
      GarantFormControl: new FormControl("", [Validators.required]),
      FormulaFormControl: new FormControl("", [Validators.required]),
      EquvalntFormControl: new FormControl("", [Validators.required]),
    });
  }
}
