import {
  CheckAgencyPolicyValidateOTPReq,
  CheckAgencyPolicyValidateOTPResp,
} from '&app/agent-modules/models/subscriptionDS';
import { SubscriptionServiceService } from '&app/agent-modules/services/subscription-service.service';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-cstmzone-cstmpayatagent-otp',
  templateUrl: './cstmzone-cstmpayatagent-otp.component.html',
  styleUrls: ['./cstmzone-cstmpayatagent-otp.component.scss'],
})
export class CstmzoneCstmpayatagentOtpComponent implements OnInit {
  hideform: boolean = false;
  checkAgencyPolicyValidateOTPReq: CheckAgencyPolicyValidateOTPReq = {
    agentID: 0,
    contractNumber: '',
    phone: '',
    otp: '',
  };
  checkAgencyPolicyValidateOTPResp: CheckAgencyPolicyValidateOTPResp;
  hideRequired: boolean = true;
  wrongotp: boolean = false;

  myFormOTP = this.formBuilder.group({
    otpFormControl: new FormControl('', [Validators.required]),
  });

  constructor(
    private formBuilder: FormBuilder,
    public dialogRef: MatDialogRef<any>,
    private dialog: MatDialog,
    private subscriptionServiceService: SubscriptionServiceService
  ) {}

  ngOnInit(): void {}

  // onConfirm(data: any) {
  //   this.hideform = data;
  // }
  onCancel() {
    this.dialogRef.close(CstmzoneCstmpayatagentOtpComponent);
  }
  async onClickConfirm(value: string) {
    this.checkAgencyPolicyValidateOTPReq.contractNumber =
      this.subscriptionServiceService.checkAgencyPolicyResp.contractNumber;
    this.checkAgencyPolicyValidateOTPReq.phone =
      this.subscriptionServiceService.checkAgencyPolicyResp.phoneNo;
    this.checkAgencyPolicyValidateOTPReq.otp = value;

    (
      await this.subscriptionServiceService.ContractPaidAgencyValidateOTP(
        this.checkAgencyPolicyValidateOTPReq
      )
    ).subscribe(
      async (data) => {
        this.checkAgencyPolicyValidateOTPResp = data;
        if (this.checkAgencyPolicyValidateOTPResp.otpValidated) {
          console.log(this.checkAgencyPolicyValidateOTPResp);
          this.subscriptionServiceService.checkAgencyPolicyValidateOTPResp =
            this.checkAgencyPolicyValidateOTPResp;
          this.subscriptionServiceService.otpValidated = true;
          this.dialogRef.close(CstmzoneCstmpayatagentOtpComponent);
        } else {
        }
      },
      (error) => {
        this.wrongotp = true;

        console.warn('hi');
      }
    );
  }
}
