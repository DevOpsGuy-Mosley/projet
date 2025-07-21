import { Component, OnInit } from "@angular/core";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import { Router } from "@angular/router";

import { MessageService } from "primeng/api";
import {
  AgentActivateResp,
  agentLoginReq,
  ContactInfoType,
  ValidateOtpReq,
  ValidateOtpResp,
} from "../Model/authModelDS";
import { AuthService } from "../Service/auth.service";
import { TranslationService } from "src/app/@core/utils";

@Component({
  selector: "app-agent-login-actvtacnt",
  templateUrl: "./agent-login-actvtacnt.component.html",
  styleUrls: ["./agent-login-actvtacnt.component.scss"],
  providers: [MessageService],
})
export class AgentLoginActvtacntComponent implements OnInit {
  hideRequired = true;
  loginform = true;
  actForm = false;
  otpForm = false;

  myFormLogin: FormGroup;

  myFormOtp: FormGroup;

  agentLoginReq: agentLoginReq = {
    emailID: "",
    phoneNumber: "",
    agnetCode: "",
  };
  activateResp: AgentActivateResp | undefined;

  validateOtpReq: ValidateOtpReq = {
    otpType: ContactInfoType.Email,
    agentID: 0,
    emailID: "",
    phoneNumber: "",
    otp: "",
    agnetCode: "",
  };

  phoneNumber = "";
  validateOtpResp: ValidateOtpResp | undefined;

  emailotp = false;
  phoneotp = false;
  emailerrorcolor = "black";
  phoneerrorcolor = "black";

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private messageService: MessageService,
    private authService: AuthService,
    private translationService: TranslationService,
  ) {
    this.handleForms();
  }

  ngOnInit() {
    this.translationService.handleTranslation();
    this.myFormLogin
      .get("emailFormControl")
      ?.setValidators([Validators.required, Validators.email]);
    this.myFormLogin
      .get("phoneFormControl")
      ?.setValidators([Validators.required, Validators.pattern("^[0-9]*$")]);
    this.myFormLogin
      .get("agentCodeFormControl")
      ?.setValidators([Validators.required]);
    this.myFormLogin
      .get("otpFormControl")
      ?.removeValidators([Validators.required]);

    this.myFormLogin.updateValueAndValidity();

    this.myFormOtp
      .get("otponeFormControl")
      ?.setValidators([Validators.required]);
    this.myFormOtp
      .get("otptwoFormControl")
      ?.setValidators([Validators.required]);

    this.myFormOtp.updateValueAndValidity();
  }

  async onVerify() {
    this.agentLoginReq.emailID = this.myFormLogin.value.emailFormControl;
    this.agentLoginReq.agnetCode = this.myFormLogin.value.agentCodeFormControl;
    this.phoneNumber = this.myFormLogin.value.phoneFormControl;
    this.agentLoginReq.phoneNumber = this.phoneNumber.toString();
    (await this.authService.agentVerifyProfile(this.agentLoginReq)).subscribe({
      next: async (data) => {
        this.activateResp = data;
        if (this.activateResp.apiStatus) {
          this.actForm = !this.actForm;
          this.loginform = !this.loginform;
        }
        return data;
      },
      error: () => {
        this.translateErrorsMessage(
          "warn",
          "Avertissement",
          "active_acount_warning",
        );
      },
    });
  }

  translateErrorsMessage(severity: string, summary: string, value: string) {
    this.translationService
      .handleTranslateMessage(value)
      .subscribe((detail) => {
        console.log("detail message", detail);
        this.showTopCenter(severity, summary, detail);
      });
  }

  showTopCenter(severity = "info", summary: string, detail: string) {
    this.messageService.add({
      key: "tc",
      severity: severity,
      summary: summary,
      detail: detail,
      life: 3800,
    });
  }

  async onGenerate() {
    this.agentLoginReq.emailID = this.myFormLogin.value.emailFormControl;
    this.agentLoginReq.agnetCode = this.myFormLogin.value.agentCodeFormControl;
    const phoneNumber = this.myFormLogin.value.phoneFormControl;
    this.agentLoginReq.phoneNumber = phoneNumber.toString();
    (await this.authService.agentActivateProfile(this.agentLoginReq)).subscribe(
      async (data) => {
        this.activateResp = data;
        if (this.activateResp.apiStatus) {
          this.otpForm = !this.otpForm;
          this.actForm = !this.actForm;
        }
      },
    );
  }

  async onActivate() {
    this.validateOtpReq.otp = this.myFormOtp.value.otponeFormControl;
    this.validateOtpReq.otpType = ContactInfoType.Email;
    this.validateOtpReq.emailID = this.myFormLogin.value.emailFormControl;
    this.agentLoginReq.agnetCode = this.myFormLogin.value.agentCodeFormControl;
    this.validateOtpReq.phoneNumber = this.phoneNumber.toString();
    this.validateOtpReq.agentID = 0;
    (await this.authService.ValidateOTP(this.validateOtpReq)).subscribe(
      async (data) => {
        this.validateOtpResp = data;
        if (this.validateOtpResp.otpStatus) {
          this.emailerrorcolor = "black";
          this.validateOtpReq.otp = this.myFormOtp.value.otptwoFormControl;
          this.validateOtpReq.otpType = ContactInfoType.Phone;
          this.validateOtpReq.emailID = this.myFormLogin.value.emailFormControl;
          this.agentLoginReq.agnetCode =
            this.myFormLogin.value.agentCodeFormControl;
          this.validateOtpReq.phoneNumber = this.phoneNumber.toString();
          this.validateOtpReq.agentID = 0;
          (await this.authService.ValidateOTP(this.validateOtpReq)).subscribe(
            (data) => {
              this.validateOtpResp = data;
              if (this.validateOtpResp.otpStatus) {
                this.phoneerrorcolor = "black";
                this.showTopCenter(
                  "success",
                  "Success",
                  "Account successfully activated",
                );
                this.router.navigate(["Login"]);
              }
            },
          );
        } else {
          this.emailotp = true;
          this.emailerrorcolor = "red";
        }
      },
    );
  }

  handleForms() {
    this.myFormLogin = this.formBuilder.group({
      emailFormControl: new FormControl(""),
      phoneFormControl: new FormControl(""),
      agentCodeFormControl: new FormControl(""),
      otpFormControl: new FormControl(""),
    });

    this.myFormOtp = this.formBuilder.group({
      otponeFormControl: new FormControl(""),
      otptwoFormControl: new FormControl(""),
    });
  }
}
