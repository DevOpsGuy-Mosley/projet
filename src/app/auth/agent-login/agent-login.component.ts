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
  isgenerateOTP = false;
  otpstatus = true;

  loginResp: AgentLoginResp | undefined;
  otperrorcolor = "";
  agentLoginReq: agentLoginReq = {
    emailID: "",
    phoneNumber: "",
    agnetCode: "",
  };

  validateOtpReq: ValidateOtpReq = {
    otpType: ContactInfoType.Email,
    agentID: 0,
    emailID: "",
    phoneNumber: "",
    otp: "",
    agnetCode: "",
  };

  myFormLogin = this.formBuilder.group({
    email: ["", [Validators.required, Validators.email]],
    phone: ["", [Validators.required, Validators.pattern("[0-9]\\d{9}")]],
    otp: [""],
  });

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private messageService: MessageService,
    private translationService: TranslationService,
  ) {}

  ngOnInit() {
    this.translationService.handleTranslation();
  }

  ValidateOTP() {
    const { email, phone, otp } = this.myFormLogin.value;

    this.validateOtpReq = {
      emailID: email,
      agentID: 0,
      phoneNumber: phone,
      otp: otp,
      otpType: ContactInfoType.Email,
      agnetCode: this.loginResp?.agentDtls.codedp as string,
    };

    console.log("validateOtpReq", this.validateOtpReq);
    console.log("myFormLogin", this.myFormLogin.value);
    console.log("myFormLogin", this.myFormLogin.valid);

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
      this.agentLoginReq.emailID = this.myFormLogin.value.email;
      this.agentLoginReq.phoneNumber = this.myFormLogin.value.phone;

      (await this.authService.agentLogin(this.agentLoginReq)).subscribe({
        next: (data: AgentLoginResp) => {
          this.loginResp = data;
          if (this.loginResp.registerd) {
            this.isgenerateOTP = true;
            this.myFormLogin
              .get("otp")
              ?.setValidators([
                Validators.required,
                Validators.pattern("[0-9]\\d{5}"),
              ]);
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

  get emailErrors() {
    const field = this.myFormLogin.get("email");
    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "email_required";
      } else if (field.errors?.["email"]) {
        return "emailvalide_warning";
      }
    }
    return;
  }

  get phoneErrors() {
    const field = this.myFormLogin.get("phone");
    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "req_field";
      } else if (field?.errors?.["pattern"]) {
        return "phone_number_warning";
      }
    }
    return;
  }

  get otpErrors(): string | undefined {
    const field = this.myFormLogin.get("otp");
    const errors = field?.errors;
    if (errors) {
      if (errors["required"]) {
        return "req_field";
      } else if (errors["pattern"]) {
        return "entr_otp_mail";
      }
    } else if (field?.touched || field?.dirty) {
      if (errors && errors["required"]) {
        return "req_field";
      }
    }
    return undefined;
  }
}
