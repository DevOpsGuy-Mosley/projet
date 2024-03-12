import { Component, OnInit } from "@angular/core";
import { FormBuilder, Validators } from "@angular/forms";
import { Router } from "@angular/router";
import {
  agentLoginReq,
  AgentLoginResp,
  ContactInfoType,
  ValidateOtpReq,
  ValidateOtpResp,
} from "../../Model/authModelDS";
import { AuthService } from "../../Service/auth.service";
import { MessageService } from "primeng/api";
import { TranslationService } from "src/app/@core/utils";

@Component({
  selector: "app-agent-login",
  templateUrl: "./agent-login.component.html",
  styleUrls: ["./agent-login.component.scss"],
  providers: [MessageService],
})
export class AgentLoginComponent implements OnInit {
  hideRequired = true;
  hideform = false;
  acthide = true;
  loginResp: AgentLoginResp | undefined;

  myFormLogin = this.formBuilder.group({
    emailFormControl: ["", [Validators.required, Validators.email]],
    phoneFormControl: [
      "",
      [Validators.required, Validators.pattern("^[0-9]*$")],
    ],
    otpFormControl: [""],
  });
  otperrorcolor = "";
  otpstatus = true;
  agentLoginReq: agentLoginReq = {
    emailID: "",
    phoneNumber: "",
    agnetCode: "",
  };

  phoneno = "";

  validateOtpReq: ValidateOtpReq = {
    otpType: ContactInfoType.Email,
    agentID: 0,
    emailID: "",
    phoneNumber: "",
    otp: "",
    agnetCode: "",
  };

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private messageService: MessageService,
    private translationService: TranslationService,
  ) {}

  ngOnInit(): void {
    this.translationService.handleTranslation();
  }

  ValidateOTP(otp: string) {
    this.validateOtpReq.otp = otp;
    this.validateOtpReq.agentID = 0;
    this.validateOtpReq.emailID = this.myFormLogin.value.emailFormControl;
    this.validateOtpReq.phoneNumber = this.phoneno.toString();
    this.validateOtpReq.agnetCode = this.loginResp?.agentDtls.codedp as string;

    this.myFormLogin
      .get("otpFormControl")
      ?.removeValidators([Validators.required]);
    this.myFormLogin.updateValueAndValidity();

    if (this.myFormLogin.valid) {
      this.authService.ValidateOTP(this.validateOtpReq).subscribe({
        next: (validateOtpResp: ValidateOtpResp) => {
          const { apiStatus, otpStatus, token } = validateOtpResp;
          if (apiStatus && otpStatus && !!token) {
            this.otperrorcolor = "black";

            this.authService.setGuardFlagPayment(
              this.loginResp?.paymentFlag as boolean,
            );
            this.router.navigate(["/Dashboard"]);
          } else {
            this.otperrorcolor = "red";
          }
        },
        error: () => {
          this.otperrorcolor = "red";
        },
      });
    }
  }

  async generateOTP() {
    if (this.myFormLogin.valid) {
      this.agentLoginReq.emailID = this.myFormLogin.value.emailFormControl;
      this.phoneno = this.myFormLogin.value.phoneFormControl;
      this.agentLoginReq.phoneNumber = this.phoneno.toString();
      (await this.authService.agentLogin(this.agentLoginReq)).subscribe({
        next: (data: AgentLoginResp) => {
          this.loginResp = data;
          if (this.loginResp.registerd) {
            this.hideform = !this.hideform;
            this.acthide = !this.acthide;
          }
        },

        error: () => {
          this.showTopCenter(
            "warn",
            "Avertissement",
            "Veuillez vous assurer que votre profil est activer ou existe avant de vous connecter",
          );
        },
      });
    }
  }

  showTopCenter(severity = "info", summary: string, detail: string) {
    this.messageService.add({
      key: "tc",
      severity: severity,
      summary: summary,
      detail: detail,
    });
  }
}
