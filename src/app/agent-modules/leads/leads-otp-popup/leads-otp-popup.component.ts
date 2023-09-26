import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { LeadsOtpFailurepopupComponent } from '../leads-otp-failurepopup/leads-otp-failurepopup.component';
import {
  leadValidateOtpInfo,
  leadValidateOtpresp,
  leadConvertInfo,
  leadConvertInforesp,
} from '&app/agent-modules/models/LeadsDS';
import { CustomerServiceService } from '&app/agent-modules/services/customer-service.service';
import { LeadsserviceService } from '&app/agent-modules/services/leadsservice.service';

@Component({
  selector: 'app-leads-otp-popup',
  templateUrl: './leads-otp-popup.component.html',
  styleUrls: ['./leads-otp-popup.component.scss'],
})
export class LeadsOtpPopupComponent implements OnInit {
  disable: boolean = false;
  hideRequired: boolean = true;
  wrongotp: boolean = false;
  email: string = '';
  leadValidateOtpInfoReq: leadValidateOtpInfo = {
    leadID: '',
    phoneNumber: '',
    oTP: '',
  };
  leadValidateOtpResp: leadValidateOtpresp;
  leadConvertInfoReq: leadConvertInfo = {
    leadID: '',
    phoneNumber: '',
  };
  leadConvertInfoResp: leadConvertInforesp;
  myFormOTP = this.formBuilder.group({
    otpFormControl: new FormControl('', [Validators.required]),
  });

  constructor(
    private formBuilder: FormBuilder,
    private CustomerService: CustomerServiceService,
    public dialogRef: MatDialogRef<any>,
    private dialog: MatDialog,
    private router: Router,
    private leadsservice: LeadsserviceService
  ) {}

  ngOnInit(): void {}

  onCancel() {
    this.dialogRef.close(LeadsOtpPopupComponent);
  }

  async onClickConfirm() {
    this.disable = true;
    this.email = this.leadsservice.getemail();
    this.leadValidateOtpInfoReq.leadID = this.leadsservice.getLeadID();
    this.leadValidateOtpInfoReq.phoneNumber = this.leadsservice.getphoneno();
    this.leadValidateOtpInfoReq.oTP = this.myFormOTP.value.otpFormControl;

    console.log('req', this.leadValidateOtpInfoReq);
    console.log(JSON.stringify(this.leadValidateOtpInfoReq));

    (
      await this.leadsservice.ValidateLeadMobileOtp(this.leadValidateOtpInfoReq)
    ).subscribe({
      next: async (data: leadValidateOtpresp) => {
        this.leadValidateOtpResp = data;
        if (this.leadValidateOtpResp.apistatus) {
          this.leadConvertInfoReq.leadID = this.leadsservice.getLeadID();
          this.leadConvertInfoReq.phoneNumber = this.leadsservice.getphoneno();

          console.log('reqconvertlead', this.leadConvertInfoReq);
          console.log(JSON.stringify(this.leadConvertInfoReq));

          (
            await this.leadsservice.ConvertLead(this.leadConvertInfoReq)
          ).subscribe({
            next: async (data) => {
              this.leadConvertInfoResp = data;

              if (this.leadConvertInfoResp.apistatus) {
                sessionStorage.setItem('getquotecustomeremail', this.email);
                this.CustomerService.setnavigatio('lead');
                this.CustomerService.setLeadDob(this.leadConvertInfoResp.dob);
                this.dialogRef.close(LeadsOtpPopupComponent);
                this.router.navigate(['Quotes/GetQuote']);
              }
            },
            error: (err) => {
              console.warn('convetleadresp', JSON.stringify(err));
              this.disable = false;
            },
          });
        }
      },

      error: () => {
        this.disable = false;
        this.dialog.open(LeadsOtpFailurepopupComponent);
        this.dialogRef.close(LeadsOtpPopupComponent);
      },
    });
  }
}
