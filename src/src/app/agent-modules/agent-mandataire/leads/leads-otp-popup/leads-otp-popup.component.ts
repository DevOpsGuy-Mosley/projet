import { Component, Inject, OnInit } from "@angular/core";
import { FormBuilder, FormControl, Validators } from "@angular/forms";
import {
  MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA,
  MatLegacyDialog as MatDialog,
  MatLegacyDialogRef as MatDialogRef,
} from "@angular/material/legacy-dialog";
import { Router } from "@angular/router";
import { LeadsOtpFailurepopupComponent } from "../leads-otp-failurepopup/leads-otp-failurepopup.component";
import {
  leadValidateOtpInfo,
  leadValidateOtpresp,
  leadConvertInfo,
  leadConvertInforesp,
} from "&app/agent-modules/models/LeadsDS";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { LeadsserviceService } from "&app/agent-modules/services/leadsservice.service";
import { PATH_QUOTES } from "&app/@core/utils";
import { CustomerInfos, CustomerShareService } from "&app/@shares";

@Component({
  selector: "app-leads-otp-popup",
  templateUrl: "./leads-otp-popup.component.html",
  styleUrls: ["./leads-otp-popup.component.scss"],
})
export class LeadsOtpPopupComponent implements OnInit {
  disable = false;
  hideRequired = true;
  wrongotp = false;
  email = "";
  leadValidateOtpInfoReq: leadValidateOtpInfo = {
    leadID: "",
    phoneNumber: "",
    oTP: "",
  };
  leadValidateOtpResp: leadValidateOtpresp;
  leadConvertInfoReq: leadConvertInfo = {
    leadID: "",
    phoneNumber: "",
  };
  leadConvertInfoResp: leadConvertInforesp;
  myFormOTP = this.formBuilder.group({
    otpFormControl: new FormControl("", [Validators.required]),
  });
  isSubmitedLoading = false;
  customerData: CustomerInfos;

  constructor(
    private formBuilder: FormBuilder,
    private CustomerService: CustomerServiceService,
    public dialogRef: MatDialogRef<unknown>,
    private dialog: MatDialog,
    private router: Router,
    private leadsservice: LeadsserviceService,
    private customerShareService: CustomerShareService,
    @Inject(MAT_DIALOG_DATA) public data: CustomerInfos,
  ) {}

  ngOnInit(): void {
    this.customerData = this.data;
  }

  onCancel() {
    this.dialogRef.close(LeadsOtpPopupComponent);
  }

  async onClickConfirm() {
    this.disable = true;
    this.email = this.leadsservice.getemail();
    this.leadValidateOtpInfoReq.leadID = this.leadsservice.getLeadID();
    this.leadValidateOtpInfoReq.phoneNumber = this.leadsservice.getphoneno();
    this.leadValidateOtpInfoReq.oTP = this.myFormOTP.value.otpFormControl;
    (
      await this.leadsservice.ValidateLeadMobileOtp(this.leadValidateOtpInfoReq)
    ).subscribe({
      next: async (data: leadValidateOtpresp) => {
        this.leadValidateOtpResp = data;
        if (this.leadValidateOtpResp.apistatus) {
          this.leadConvertInfoReq.leadID = this.leadsservice.getLeadID();
          this.leadConvertInfoReq.phoneNumber = this.leadsservice.getphoneno();

          (
            await this.leadsservice.ConvertLead(this.leadConvertInfoReq)
          ).subscribe({
            next: async (data) => {
              this.leadConvertInfoResp = data;

              if (this.leadConvertInfoResp.apistatus) {
                sessionStorage.setItem("getquotecustomeremail", this.email);
                this.disable = false;
                this.CustomerService.setnavigatio("lead");
                this.CustomerService.setLeadDob(this.leadConvertInfoResp.dob);
                this.customerShareService.setCustomer(this.customerData);
                this.dialogRef.close(LeadsOtpPopupComponent);
                this.router.navigate([PATH_QUOTES.getQuote]);
              }
            },
            error: (err) => {
              console.warn("convetleadresp", JSON.stringify(err));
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
