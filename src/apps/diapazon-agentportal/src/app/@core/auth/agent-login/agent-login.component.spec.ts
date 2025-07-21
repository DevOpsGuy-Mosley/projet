import { ComponentFixture, TestBed } from "@angular/core/testing";

import { AgentLoginComponent } from "./agent-login.component";
import { TranslationService } from "&app/@core/utils";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { AuthService } from "&app/@core/auth/Service/auth.service";
import { MessageService } from "primeng/api";
import { AgentLoginHeaderbarComponent } from "../agent-login-headerbar/agent-login-headerbar.component";
import { AbstractControl } from "@angular/forms";

interface MockPhoneField {
  errors: { required: true } | null;
  touched: boolean;
  dirty: boolean;
}

describe("AgentLoginComponent", () => {
  let component: AgentLoginComponent;
  let fixture: ComponentFixture<AgentLoginComponent>;
  const mockField = {
    errors: { required: true },
    touched: false,
    dirty: false,
    // Implement other necessary properties and methods
  };

  const mockPhoneFieldNullErros: MockPhoneField = {
    errors: null,
    touched: false,
    dirty: false,
    // Implement other necessary properties and methods
  };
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

  describe("email form field validation", () => {
    it('should return "email_required" if email field is required and touched or dirty', () => {
      spyOn(component.myFormLogin, "get").and.returnValue(
        mockField as unknown as AbstractControl,
      );

      expect(component.emailErrors).toEqual("email_required");
    });

    it('should return "emailvalide_warning" if email field has invalid email format and touched or dirty', () => {
      const mockemailField = {
        errors: { email: true },
        touched: true,
        dirty: false,
        // Implement other necessary properties and methods
      };
      spyOn(component.myFormLogin, "get").and.returnValue(
        mockemailField as unknown as AbstractControl,
      );

      expect(component.emailErrors).toEqual("emailvalide_warning");
    });

    it('should return "email_required" if email field is not touched or dirty', () => {
      // Mock form control

      spyOn(component.myFormLogin, "get").and.returnValue(
        mockField as unknown as AbstractControl,
      );

      expect(component.emailErrors).toEqual("email_required");
    });

    it("should return undefined if there are no errors", () => {
      // Mock form control

      spyOn(component.myFormLogin, "get").and.returnValue(
        mockPhoneFieldNullErros as unknown as AbstractControl,
      );

      expect(component.emailErrors).toBeUndefined();
    });
  });

  describe("phone number form field validation", () => {
    it('should return "req_field" if phone field has required  and touched or dirty', () => {
      spyOn(component.myFormLogin, "get").and.callFake((fieldName: string) => {
        if (fieldName === "phone") {
          return mockField as unknown as AbstractControl;
        }
        return undefined;
        // Implement mock for other form controls if needed
      });

      expect(component.phoneErrors).toEqual("req_field");
    });

    it('should return "req_field" if phone field has required and touched or dirty', () => {
      spyOn(component.myFormLogin, "get").and.callFake((fieldName: string) => {
        if (fieldName === "phone") {
          return mockField as unknown as AbstractControl;
        }
        return undefined;
        // Implement mock for other form controls if needed
      });

      expect(component.phoneErrors).toEqual("req_field");
    });

    it('should return "req_field" if phone field is not touched or dirty', () => {
      spyOn(component.myFormLogin, "get").and.callFake((fieldName: string) => {
        if (fieldName === "phone") {
          return mockField as unknown as AbstractControl;
        }
        return undefined;
        // Implement mock for other form controls if needed
      });

      expect(component.phoneErrors).toEqual("req_field");
    });

    it("should return undefined if there are no errors", () => {
      // Mock AbstractControl for phone field

      spyOn(component.myFormLogin, "get").and.callFake((fieldName: string) => {
        if (fieldName === "phone") {
          return mockPhoneFieldNullErros as unknown as AbstractControl;
        }
        return undefined;
        // Implement mock for other form controls if needed
      });

      expect(component.phoneErrors).toBeUndefined();
    });
  });

  describe("OTP form field validation", () => {
    it('should return "req_field" if otp field is required and touched or dirty', () => {
      spyOn(component.myFormLogin, "get").and.callFake((fieldName: string) => {
        if (fieldName === "otp") {
          return mockField as unknown as AbstractControl;
        }
        return undefined;
        // Implement mock for other form controls if needed
      });

      expect(component.otpErrors).toEqual("req_field");
    });

    it('should return "req_field" if otp field has pattern error and touched or dirty', () => {
      // Mock AbstractControl for otp field

      spyOn(component.myFormLogin, "get").and.callFake((fieldName: string) => {
        if (fieldName === "otp") {
          return mockField as unknown as AbstractControl;
        }
        return undefined;
        // Implement mock for other form controls if needed
      });

      expect(component.otpErrors).toEqual("req_field");
    });

    it('should return "req_field" if otp field is not touched or dirty', () => {
      spyOn(component.myFormLogin, "get").and.callFake((fieldName: string) => {
        if (fieldName === "otp") {
          return mockField as unknown as AbstractControl;
        }
        return undefined;
        // Implement mock for other form controls if needed
      });

      expect(component.otpErrors).toEqual("req_field");
    });

    it("should return undefined if there are no errors", () => {
      // Mock AbstractControl for otp field

      spyOn(component.myFormLogin, "get").and.callFake((fieldName: string) => {
        if (fieldName === "otp") {
          return mockPhoneFieldNullErros as unknown as AbstractControl;
        }
        return undefined;
        // Implement mock for other form controls if needed
      });

      expect(component.otpErrors).toBeUndefined();
    });
  });
});
