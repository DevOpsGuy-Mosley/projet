import { ComponentFixture, TestBed } from "@angular/core/testing";

import { AgentLoginComponent } from "./agent-login.component";
import { TranslationService } from "&app/@core/utils";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { AuthService } from "&app/@core/auth/Service/auth.service";
import { MessageService } from "primeng/api";
import { AgentLoginHeaderbarComponent } from "../agent-login-headerbar/agent-login-headerbar.component";

describe("AgentLoginComponent", () => {
  let component: AgentLoginComponent;
  let fixture: ComponentFixture<AgentLoginComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AgentLoginComponent, AgentLoginHeaderbarComponent],
      providers: [
        { provide: AuthService, useValue: {} },
        MessageService,
        TranslationService,
      ],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AgentLoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  describe("phone number form field validation", () => {
    it('should return "email_required" when required error exists and field is touched or dirty', () => {
      component.myFormLogin.get("email")?.setErrors({ required: true });
      component.myFormLogin.get("email")?.markAsTouched();
      component.myFormLogin.get("email")?.markAsDirty();
      expect(component.emailErrors).toEqual("email_required");
    });

    it('should return "emailvalide_warning" when email pattern error exists and field is touched or dirty', () => {
      component.myFormLogin.get("email")?.setValue("invalid_email");
      component.myFormLogin.get("email")?.setErrors({ email: true });
      component.myFormLogin.get("email")?.markAsTouched();
      component.myFormLogin.get("email")?.markAsDirty();
      expect(component.emailErrors).toEqual("emailvalide_warning");
    });

    it("should return undefined when no errors or field is not touched or dirty", () => {
      expect(component.emailErrors).toBeUndefined();
    });
  });
  describe("phone number form field validation", () => {
    it('should return "req_field" when required error exists and field is touched or dirty', () => {
      component.myFormLogin.get("phone")?.setErrors({ required: true });
      component.myFormLogin.get("phone")?.markAsTouched();
      component.myFormLogin.get("phone")?.markAsDirty();

      expect(component.phoneErrors).toEqual("req_field");
    });

    it('should return "phone_number_warning" when pattern error exists and field is touched or dirty', () => {
      component.myFormLogin.get("phone")?.setValue("invalid_value");
      component.myFormLogin.get("phone")?.setErrors({ pattern: true });
      component.myFormLogin.get("phone")?.markAsTouched();
      component.myFormLogin.get("phone")?.markAsDirty();

      expect(component.phoneErrors).toEqual("phone_number_warning");
    });

    it("should return undefined when no errors or field is not touched or dirty", () => {
      expect(component.phoneErrors).toBeUndefined();
    });
  });

  describe("OTP form field validation", () => {
    it('should return "req_field" when required error exists', () => {
      component.myFormLogin.get("otp")?.setValue("invalid_value");
      component.myFormLogin.get("otp")?.setErrors({ required: true });
      expect(component.otpErrors).toEqual("req_field");
    });

    it('should return "entr_otp_mail" when pattern error exists', () => {
      component.myFormLogin.get("otp")?.setValue("invalid_value");
      component.myFormLogin.get("otp")?.setErrors({ pattern: true });
      expect(component.otpErrors).toEqual("entr_otp_mail");
    });

    it("should return undefined when no errors and untouched", () => {
      expect(component.otpErrors).toBeUndefined();
    });
  });
});
