import { UserService } from "&app/@core/services/user-service";
import { PATH_PLOLICIES } from "&app/@core/utils";
import { UserModule } from "&app/@shares";
import {
  PolicyotpvalidateReq,
  PolicyotpGenerateReq,
  ProfilePolicyReq,
  ProfilePolicyResp,
  LifeNonlife,
} from "&app/agent-modules/models/AgentPoliciesDS";
import { AgentpoliciesServiceService } from "&app/agent-modules/services/agentpolicies-service.service";
import { Component, OnInit } from "@angular/core";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import { Router } from "@angular/router";
import { ValidateOtpResp } from "&app/@core/auth/Model/authModelDS";
import { MatDialog } from "@angular/material/dialog";

@Component({
  selector: "app-policy-validate-otp-popup",
  templateUrl: "./policy-validate-otp-popup.component.html",
  styleUrls: ["./policy-validate-otp-popup.component.scss"],
})
export class PolicyValidateOtpPopupComponent implements OnInit {
  policyotpvalidateReq: PolicyotpvalidateReq = {
    agentcode: "",
    policyno: "",
    customerphone: "",
    customerEmail: "",
    otp: "",
  };
  myFormOTP: FormGroup;

  policytype = "";
  policyotpGenerateReq: PolicyotpGenerateReq;
  validateOtpResp: ValidateOtpResp;
  hideRequired = true;
  wrongotp = 0;

  profilePolicyReq: ProfilePolicyReq = {
    agentemail: "",
    customerEmail: "",
    contractNumber: "",
  };
  profilePolicyResp: ProfilePolicyResp;
  agentDtls: UserModule;

  constructor(
    private formBuilder: FormBuilder,
    private agentpoliciesservice: AgentpoliciesServiceService,
    private router: Router,
    private dialog: MatDialog,
    private userService: UserService,
  ) {}

  ngOnInit() {
    this.handlemyFormOTP();
    this.agentDtls = this.userService.getUserInfos();
    this.policyotpGenerateReq = this.agentpoliciesservice.getOtpGenerateReq();
    this.agentpoliciesservice.getpolicytypefornavigate();
  }

  async btnValidate() {
    if (this.myFormOTP.valid) {
      this.policyotpvalidateReq.agentcode = this.policyotpGenerateReq.agentcode;
      this.policyotpvalidateReq.customerEmail =
        this.policyotpGenerateReq.customerEmail;
      this.policyotpvalidateReq.customerphone =
        this.policyotpGenerateReq.customerphone;
      this.policyotpvalidateReq.policyno = this.policyotpGenerateReq.policyno;
      this.policyotpvalidateReq.otp = this.myFormOTP.value.otpFormControl;

      this.profilePolicyReq.contractNumber = this.policyotpGenerateReq.policyno;
      this.profilePolicyReq.customerEmail =
        this.policyotpGenerateReq.customerEmail;

      this.profilePolicyReq.agentemail = this.agentDtls.nameid;

      console.warn(JSON.stringify(this.policyotpvalidateReq));
      (
        await this.agentpoliciesservice.ValidateOtpForPolicy(
          this.policyotpvalidateReq,
        )
      ).subscribe(
        async (data) => {
          this.validateOtpResp = data;
          if (
            this.validateOtpResp.apiStatus &&
            this.validateOtpResp.otpStatus
          ) {
            this.wrongotp = 2;
            this.agentpoliciesservice
              .CustomerPolicy(this.profilePolicyReq)
              .subscribe(async (data) => {
                this.profilePolicyResp = data;
                if (this.profilePolicyResp.apiStatus) {
                  this.agentpoliciesservice.setCustomerPolicyDetails(
                    this.profilePolicyResp,
                  );
                  this.agentpoliciesservice.setpolicytypefornavigate(
                    this.profilePolicyResp.policyType.toString(),
                  );

                  if (
                    this.profilePolicyResp.policyType.toString() ===
                    LifeNonlife.life.toString()
                  ) {
                    this.router.navigate([PATH_PLOLICIES.managePolicyViewLife]);
                    this.dialog.closeAll();
                  } else if (
                    this.profilePolicyResp.policyType.toString() ===
                    LifeNonlife.nonlife.toString()
                  ) {
                    this.router.navigate([PATH_PLOLICIES.managePolicyViewLife]);
                    this.dialog.closeAll();
                  }
                }
              });
          } else {
            this.wrongotp = 1;
          }
        },
        () => {
          this.wrongotp = 1;
        },
      );
    }
  }
  onCancel() {
    this.dialog.closeAll();
  }

  handlemyFormOTP() {
    this.myFormOTP = this.formBuilder.group({
      otpFormControl: new FormControl("", [Validators.required]),
    });
  }
}
