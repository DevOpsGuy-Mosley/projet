import {
  CheckAgencyPolicyValidateOTPReq,
  CheckAgencyPolicyValidateOTPResp,
} from "&app/agent-modules/models/subscriptionDS";
import { SubscriptionServiceService } from "&app/agent-modules/services/subscription-service.service";
import { Component } from "@angular/core";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import { MatDialogRef } from "@angular/material/dialog";

@Component({
  selector: "app-cstmzone-cstmpayatagent-otp",
  templateUrl: "./cstmzone-cstmpayatagent-otp.component.html",
  styleUrls: ["./cstmzone-cstmpayatagent-otp.component.scss"],
})
export class CstmzoneCstmpayatagentOtpComponent {
  hideform = false;
  checkAgencyPolicyValidateOTPReq: CheckAgencyPolicyValidateOTPReq = {
    agentID: 0,
    contractNumber: "",
    phone: "",
    otp: "",
  };
  checkAgencyPolicyValidateOTPResp: CheckAgencyPolicyValidateOTPResp;
  hideRequired = true;
  wrongotp = false;

  myFormOTP: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    public dialogRef: MatDialogRef<unknown>,
    private subscriptionServiceService: SubscriptionServiceService,
  ) {
    this.handleFormOTP();
  }

  onCancel() {
    this.dialogRef.close(CstmzoneCstmpayatagentOtpComponent);
  }
  onClickConfirm(value: string) {
    this.checkAgencyPolicyValidateOTPReq.contractNumber = this
      .subscriptionServiceService?.checkAgencyPolicyResp
      ?.contractNumber as string;
    this.checkAgencyPolicyValidateOTPReq.phone = this.subscriptionServiceService
      ?.checkAgencyPolicyResp?.phoneNo as string;
    this.checkAgencyPolicyValidateOTPReq.otp = value;
    this.subscriptionServiceService
      .ContractPaidAgencyValidateOTP(this.checkAgencyPolicyValidateOTPReq)
      .subscribe(
        async (data) => {
          this.checkAgencyPolicyValidateOTPResp = data;
          if (this.checkAgencyPolicyValidateOTPResp.otpValidated) {
            this.subscriptionServiceService.checkAgencyPolicyValidateOTPResp =
              this.checkAgencyPolicyValidateOTPResp;
            this.subscriptionServiceService.otpValidated = true;
            this.dialogRef.close(CstmzoneCstmpayatagentOtpComponent);
          }
        },
        () => {
          this.wrongotp = true;
        },
      );
  }

  handleFormOTP() {
    this.myFormOTP = this.formBuilder.group({
      otpFormControl: new FormControl("", [Validators.required]),
    });
  }
}
