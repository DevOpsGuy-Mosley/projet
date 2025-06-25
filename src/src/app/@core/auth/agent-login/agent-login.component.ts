import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { Router } from "@angular/router";
import {
  agentLoginReq,
  AgentLoginResp,
  ContactInfoType,
  ValidateOtpReq,
  ValidateOtpResp,
} from "../Model/authModelDS";
import { AuthService } from "../Service/auth.service";
import { MessageService } from "primeng/api";
import { TranslationService } from "src/app/@core/utils";
import { PermissionManagerService } from "&app/@core/services/permission-manager/permission-manager.service";
import { Role } from "&app/@shares/models/role";

@Component({
  selector: "app-agent-login",
  templateUrl: "./agent-login.component.html",
  styleUrls: ["./agent-login.component.scss"],
  providers: [MessageService],
})
export class AgentLoginComponent implements OnInit {
  hideRequired = true;
  isgeneratedOTP = false;
  otpstatus = true;

  loginResp: AgentLoginResp | undefined;
  otperrorcolor = "";
  agentLoginReq: agentLoginReq = {
    emailID: "",
    phoneNumber: "",
    agnetCode: "",
  };

  validateOtpReq: ValidateOtpReq = {
    otpType: ContactInfoType.Phone,
    agentID: 0,
    emailID: "",
    phoneNumber: "",
    otp: "",
    agnetCode: "",
  };

  myFormLogin: FormGroup;

  warningMessage = "";
  hideotp = true;
  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private messageService: MessageService,
    private translationService: TranslationService,
    private permissionManagerService: PermissionManagerService,
  ) {
    this.handleFormLogin();
  }

  ngOnInit() {
    this.translationService.handleTranslation();
  }

  async generateOTP() {
    if (!this.isGenerateOTPUnenable()) {
      this.agentLoginReq.emailID = this.myFormLogin.value.email;
      this.agentLoginReq.phoneNumber = this.myFormLogin.value.phone;

      (await this.authService.agentLogin(this.agentLoginReq)).subscribe({
        next: (data: AgentLoginResp) => {
          this.loginResp = data;
          if (this.loginResp.registerd) {
            this.isgeneratedOTP = true;

            this.myFormLogin
              .get("otp")
              ?.setValidators([
                Validators.required,
                Validators.pattern("[0-9]\\d{5}"),
              ]);
          }
        },

        error: () => {
          this.translateErrorsMessage("generate_otp_warning");
          this.showTopCenter("warn", "Avertissement", this.warningMessage);
        },
      });
    }
  }

  ValidateOTP() {
    const { email, phone, otp } = this.myFormLogin.value;

    this.validateOtpReq = {
      emailID: email,
      agentID: 0,
      phoneNumber: phone,
      otp: otp,
      otpType: ContactInfoType.Phone,
      agnetCode: this.loginResp?.agentDtls.codedp as string,
    };

    if (this.myFormLogin.valid) {
      this.authService.ValidateOTP(this.validateOtpReq).subscribe({
        next: (validateOtpResp: ValidateOtpResp) => {
          const { apiStatus, otpStatus, token } = validateOtpResp;
          if (apiStatus && otpStatus && !!token) {
            this.otperrorcolor = "black";
            this.authService.setGuardFlagPayment(
              this.loginResp?.paymentFlag as boolean,
            );
            this.handleRedirectTo();
          } else {
            this.otperrorcolor = "red";
          }
        },
        error: (err) => {
          this.otperrorcolor = "red";
          this.translateErrorsMessage("validate_otp_warning");

          if (err.status === 400) {
            this.showTopCenter("warn", "Avertissement", this.warningMessage);
          }
        },
      });
    }
  }

  getOtpType() {
    return this.loginResp?.agentDtls.typeAgent === Role.CHAP_CHAP
      ? ContactInfoType.Phone
      : ContactInfoType.Email;
  }

  handleRedirectTo() {
    const role = this.permissionManagerService.getRole();
    if (
      role === Role.MANDATAIRE ||
      role === Role.REPRESENTATIVE_AGENT ||
      role === Role.AZ_AGENT
    ) {
      this.router.navigate(["/Mandataire/Leads"]);
    } else if (role === Role.CHAP_CHAP) {
      this.router.navigate(["/Payment/ChapChap"]);
    }
  }
  translateErrorsMessage(value: string) {
    this.translationService.handleTranslateMessage(value).subscribe((value) => {
      this.warningMessage = value;
    });
  }

  showTopCenter(severity = "info", summary: string, detail: string) {
    this.messageService.add({
      key: "tc",
      severity: severity,
      summary: summary,
      detail: detail,
    });
  }

  get emailErrors(): string | undefined {
    const field = this.myFormLogin.get("email");

    if (field?.errors) {
      if (field.errors.required && (field.touched || field.dirty)) {
        return "email_required";
      } else if (field.errors.email && (field.touched || field.dirty)) {
        return "emailvalide_warning";
      } else if (!field.touched || !field.dirty) {
        return "email_required";
      }
    }

    return undefined;
  }

  get phoneErrors() {
    const field = this.myFormLogin.get("phone");
    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "req_field";
      } else if (field?.errors?.["pattern"]) {
        return "phone_number_warning";
      }
    } else if (field?.errors && (!field.touched || !field.dirty)) {
      return "req_field";
    }
    return undefined;
  }

  get otpErrors(): string | undefined {
    const field = this.myFormLogin.get("otp");
    const errors = field?.errors;
    if (errors && (field.touched || field.dirty)) {
      if (errors["required"]) {
        return "req_field";
      } else if (errors["pattern"]) {
        return "entr_otp_phn";
      }
    } else if (field?.errors && (!field.touched || !field.dirty)) {
      return "req_field";
    }
    return undefined;
  }

  isGenerateOTPUnenable(): boolean {
    const isFormInvalid = this.myFormLogin.invalid;
    if (!this.isgeneratedOTP) {
      return isFormInvalid;
    } else {
      return !!this.phoneErrors || !!this.emailErrors;
    }
  }

  handleFormLogin() {
    this.myFormLogin = this.formBuilder.group({
      email: ["", [Validators.required, Validators.email]],
      phone: ["", [Validators.required, Validators.pattern("[0-9]\\d{9}")]],
      otp: [""],
    });
  }
}
