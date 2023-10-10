import { UserService } from '&app/@core/services/user-service';
import { UserModels } from '&app/@shares';
import {
  PolicyotpvalidateReq,
  PolicyotpGenerateReq,
  ProfilePolicyReq,
  ProfilePolicyResp,
  LifeNonlife,
} from '&app/agent-modules/models/AgentPoliciesDS';
import { AgentpoliciesServiceService } from '&app/agent-modules/services/agentpolicies-service.service';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';
import {
  RepresentativeAgentDto,
  ValidateOtpResp,
} from 'src/app/Model/authModelDS';

@Component({
  selector: 'app-policy-validate-otp-popup',
  templateUrl: './policy-validate-otp-popup.component.html',
  styleUrls: ['./policy-validate-otp-popup.component.scss'],
})
export class PolicyValidateOtpPopupComponent implements OnInit {
  
  policyotpvalidateReq: PolicyotpvalidateReq = {
    agentcode: '',
    policyno: '',
    customerphone: '',
    customerEmail: '',
    otp: '',
  };
  myFormOTP = this.formBuilder.group({
    otpFormControl: new FormControl('', [Validators.required]),
  });
  
  policytype: string = '';
  policyotpGenerateReq: PolicyotpGenerateReq;
  validateOtpResp: ValidateOtpResp;
  hideRequired: boolean = true;
  wrongotp: number = 0;
  
  profilePolicyReq: ProfilePolicyReq = {
    agentemail: '',
    customerEmail: '',
    contractNumber: '',
  };
  profilePolicyResp: ProfilePolicyResp;
  agentDtls:UserModels;

  constructor(
    private formBuilder: FormBuilder,
    private agentpoliciesservice: AgentpoliciesServiceService,
    private router: Router,
    private dialog: MatDialog,
    private UserService: UserService,
    private cookieService: CookieService
  ) {}

  ngOnInit(): void {
    this.agentDtls = JSON.parse(this.cookieService.get('CURRENT_USER'))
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
          this.policyotpvalidateReq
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
                    this.profilePolicyResp
                  );
                  this.agentpoliciesservice.setpolicytypefornavigate(
                    this.profilePolicyResp.policyType.toString()
                  );

                  if (
                    this.profilePolicyResp.policyType.toString() ==
                    LifeNonlife.life.toString()
                  ) {
                    this.router.navigate(['/Policies/ManagePolicyViewLife']);
                    this.dialog.closeAll();
                  } else if (
                    this.profilePolicyResp.policyType.toString() ==
                    LifeNonlife.nonlife.toString()
                  ) {
                    this.router.navigate(['/Policies/ManagePolicyViewNonLife']);
                    this.dialog.closeAll();
                  }
                }
              });
          } else {
            this.wrongotp = 1;
          }
        },
        (error) => {
          this.wrongotp = 1;
        }
      );
    }
  }
  onCancel() {
    this.dialog.closeAll();
  }
}
