import { ComponentFixture, TestBed } from "@angular/core/testing";

import { EmailExistFormComponent } from "./email-exist-form.component";

import {
  TranslateFakeLoader,
  TranslateLoader,
  TranslateModule,
  TranslateService,
} from "@ngx-translate/core";
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { FILES } from "&app/@shares/constants";
import {
  BeneficiaryFormGroup,
  Gender,
  PaymentMethod,
  RelationshipCode,
} from "&app/agent-modules/models/molo-molo.module";
import { DebugElement, EventEmitter } from "@angular/core";
import { By } from "@angular/platform-browser";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { MatButtonModule } from "@angular/material/button";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { HttpClientModule } from "@angular/common/http";
import { of, throwError } from "rxjs";

const createOneBeneficiaryGroup = (): BeneficiaryFormGroup => {
  return new FormBuilder().group({
    firstnameBeneficiary: [""],
    lastnameBeneficiary: [""],
    birthdateBeneficiary: [""],
    idCardTypeBeneficiary: [""],
    idNumberBeneficiary: [""],
    phoneBeneficiary: [""],
    email: [""],
    gender: [Gender.DEFAULT],
    relationship: [RelationshipCode.Default],
    percentage: [0],
    uploadIdDocumentBeneficiary: [FILES],
  });
};

const mockResponse = {
  data: {
    accountNumber: 123456789,
    address: "123 Rue de Paris",
    birthdate: "1990-01-01",
    birthplace: "Paris",
    creation: "2023-01-01T10:00:00Z",
    email: "john.doe@example.com",
    employer: "OpenAI",
    firstname: "John",
    gender: "M",
    idCardType: "CNI",
    idDiapazon: "DIA001",
    idNumber: "AB1234567",
    lastUpdate: "2025-06-01T12:00:00Z",
    lastname: "Doe",
    matrimonialstatus: "SINGLE",
    oldCustomer: false,
    phone: "+33612345678",
    postalAddress: "BP 123, 75000 Paris",
    profession: "Engineer",
    profileType: "STANDARD",
    rib: "FR7612345987650123456789014",
    user: {
      id: 1,
      username: "john.doe",
      active: true,
      roles: "ROLE_USER",
    },
    active: true,
    id: 42,
    roles: "ROLE_USER",
    username: "john.doe",
    webDiapazonCustomer: true,
  },
};

const mockUniqueEmailRes = {
  status: true,
  message: "test test",
  error: false,
  data: mockResponse.data,
  idNumber: "0154",
  idCardType: "CNI",
  exists: true,
};

describe("EmailExistFormComponent", () => {
  let component: EmailExistFormComponent;
  let fixture: ComponentFixture<EmailExistFormComponent>;
  let mockCustomerService: jasmine.SpyObj<CustomerServiceService>;

  beforeEach(async () => {
    const mockCustomerServiceSpy = jasmine.createSpyObj(
      "CustomerServiceService",
      ["uniqueCustomerEmailValidators"],
    );

    await TestBed.configureTestingModule({
      imports: [
        ReactiveFormsModule,
        EmailExistFormComponent,
        BrowserAnimationsModule,
        HttpClientModule,
        MatButtonModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader,
          },
        }),
      ],
      providers: [
        FormBuilder,
        TranslateService,
        { provide: CustomerServiceService, useValue: mockCustomerServiceSpy },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(EmailExistFormComponent);
    component = fixture.componentInstance;

    component.handleEmailExitFormGoToNext = new EventEmitter<boolean>();
    mockCustomerService = TestBed.inject(
      CustomerServiceService,
    ) as jasmine.SpyObj<CustomerServiceService>;

    component.subscriptionMoloMoloForms = new FormGroup({
      emailExistForm: new FormBuilder().group({
        email: ["", [Validators.required, Validators.email]],
      }),
      moloMoloInsuredForms: new FormBuilder().group({
        customerID: [""],
        firstname: ["", Validators.required],
        lastname: ["", Validators.required],
        birthdate: ["", Validators.required],
        birthplace: ["", Validators.required],
        phone: [
          "",
          [
            Validators.required,
            Validators.pattern("^[0-9]*$"),
            Validators.minLength(10),
            Validators.maxLength(10),
          ],
        ],

        matrimonialstatus: ["", Validators.required],
        idCardType: ["", Validators.required],
        idNumber: ["", Validators.required],
        gender: ["", Validators.required],
        uploadIdDocument: [FILES, Validators.required],
        address: [""],
        postalAddress: [""],
        accountNumber: [0],
        agentCode: [""],
        profession: [""],
        employer: [""],
        rib: [""],
        idDiapazon: [""],
      }),
      beneficiaryForms: new FormBuilder().group({
        beneficiaryType: ["", Validators.required],
        beneficiaries: new FormBuilder().array<BeneficiaryFormGroup>([
          createOneBeneficiaryGroup(),
        ]),
      }),
      sommaryForms: new FormBuilder().group({
        customerID: [""],
        email: [""],
        firstname: [""],
        lastname: [""],
        birthdate: [""],
        birthplace: [""],
        phone: [""],

        matrimonialstatus: [""],
        idCardType: [""],
        idNumber: [""],
        gender: [""],
        uploadIdDocument: [FILES],
        address: [""],
        postalAddress: [""],
        accountNumber: [0],
        agentCode: [""],
        profession: [""],
        employer: [""],
        rib: [""],

        beneficiaryType: [""],
        beneficiaries: new FormBuilder().array<BeneficiaryFormGroup>([
          createOneBeneficiaryGroup(),
        ]),
        idDiapazon: [""],
        sign: ["", Validators.required],
      }),
      moloPaymentForms: new FormBuilder().group({
        cumulativeContributionsAmount: [0, Validators.required],
        totalAmountPayable: [0, Validators.required],
        paymentPhoneNumber: [
          "",
          [
            Validators.required,
            Validators.pattern("^[0-9]*$"),
            Validators.minLength(10),
            Validators.maxLength(10),
          ],
        ],
        paymentMethod: [PaymentMethod.UNKNOWN, Validators.required],
      }),
    });
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it('should render the form with id="email-exist-form"', () => {
    const formEl: DebugElement = fixture.debugElement.query(
      By.css("form#email-exist-form"),
    );
    expect(formEl).toBeTruthy();
  });

  it("should render the emailExistForm group div", () => {
    const formGroupDiv: DebugElement = fixture.debugElement.query(
      By.css('div[formGroupName="emailExistForm"]'),
    );
    expect(formGroupDiv).toBeTruthy();
  });

  it("should bind emailExistForm group to the template", () => {
    const emailExistFormGroup =
      component.subscriptionMoloMoloForms.get("emailExistForm");
    expect(emailExistFormGroup).toBeTruthy();
    expect(emailExistFormGroup?.get("email")).toBeTruthy();
  });

  it('should return "emailvalide_warning" when email is invalid and dirty', () => {
    const emailControl = component.subscriptionMoloMoloForms.get(
      "emailExistForm.email",
    );
    emailControl?.setErrors({ email: true });
    emailControl?.markAsDirty();

    expect(component.emailErrors).toBe("emailvalide_warning");
  });

  it("should return undefined when email has no error", () => {
    const emailControl = component.subscriptionMoloMoloForms.get(
      "emailExistForm.email",
    );
    emailControl?.setErrors(null);
    emailControl?.markAsTouched();

    expect(component.emailErrors).toBeUndefined();
  });

  it("should return undefined when email is invalid but not touched or dirty", () => {
    const emailControl = component.subscriptionMoloMoloForms.get(
      "emailExistForm.email",
    );
    emailControl?.setErrors({ required: true });

    expect(component.emailErrors).toBeUndefined();
  });

  it('should render email input with formControlName="email"', () => {
    const inputEl = fixture.debugElement.query(
      By.css('input[formControlName="email"]'),
    );
    expect(inputEl).toBeTruthy();
  });

  it('should return "email_required" when email is required and touched', () => {
    const emailControl = component.subscriptionMoloMoloForms.get(
      "emailExistForm.email",
    );
    emailControl?.setErrors({ required: true });
    emailControl?.markAsTouched();

    expect(component.emailErrors).toBe("email_required");
  });

  it('should return "emailvalide_warning" when email is invalid and dirty', () => {
    const emailControl = component.subscriptionMoloMoloForms.get(
      "emailExistForm.email",
    );
    emailControl?.setErrors({ email: true });
    emailControl?.markAsDirty();

    expect(component.emailErrors).toBe("emailvalide_warning");
  });

  it("should return undefined when email is invalid but not touched or dirty", () => {
    const emailControl = component.subscriptionMoloMoloForms.get(
      "emailExistForm.email",
    );
    emailControl?.setErrors({ required: true });

    expect(component.emailErrors).toBeUndefined();
  });

  it("should not show mat-error when emailErrors is empty", () => {
    spyOnProperty(component, "emailErrors", "get").and.returnValue(
      "emailvalide_warning",
    );
    fixture.detectChanges();

    const errorEl = fixture.debugElement.query(By.css("#email-errors"));
    expect(errorEl).toBeNull();
  });

  it("should disable the button when the email form is invalid", () => {
    const button: DebugElement = fixture.debugElement.query(By.css("button"));
    component.subscriptionMoloMoloForms
      .get("emailExistForm.email")
      ?.setValue("");
    component.subscriptionMoloMoloForms
      .get("emailExistForm.email")
      ?.markAsTouched();
    fixture.detectChanges();

    expect(button.nativeElement.disabled).toBeTrue();
    expect(button.classes["btndisabled"]).toBeTrue();
  });

  it("should enable the button when the email form is valid", () => {
    const button: DebugElement = fixture.debugElement.query(By.css("button"));
    component.subscriptionMoloMoloForms
      .get("emailExistForm.email")
      ?.setValue("test@example.com");
    fixture.detectChanges();

    expect(button.nativeElement.disabled).toBeFalse();
    expect(button.classes["btndisabled"]).toBeFalsy();
  });

  it("should call onGoToNext when button is clicked and form is valid", () => {
    const spy = spyOn(component, "onGoToNext");
    component.subscriptionMoloMoloForms
      .get("emailExistForm.email")
      ?.setValue("test@example.com");
    fixture.detectChanges();

    const button = fixture.debugElement.query(By.css("button"));
    button.nativeElement.click();

    expect(spy).toHaveBeenCalled();
  });

  it("should not call onGoToNext when form is invalid and button is disabled", () => {
    const spy = spyOn(component, "onGoToNext");
    component.subscriptionMoloMoloForms
      .get("emailExistForm.email")
      ?.setValue("");
    fixture.detectChanges();

    const button = fixture.debugElement.query(By.css("button"));
    button.nativeElement.click();

    expect(spy).not.toHaveBeenCalled();
  });

  it("should call checkCustomerEmailValidators with email from the form", () => {
    const testEmail = "test@example.com";
    component.subscriptionMoloMoloForms
      .get("emailExistForm.email")
      ?.setValue(testEmail);

    const spy = spyOn(component, "checkCustomerEmailValidators");

    component.onGoToNext();

    expect(spy).toHaveBeenCalledOnceWith(testEmail);
  });

  it("should patch form and emit true on successful response", () => {
    const emitSpy = spyOn(component.handleEmailExitFormGoToNext, "emit");

    mockCustomerService.uniqueCustomerEmailValidators.and.returnValue(
      of(mockUniqueEmailRes),
    );

    component.checkCustomerEmailValidators("john.doe@example.com");

    expect(component.uniqueEmailRes).toEqual(mockUniqueEmailRes);
    expect(
      component.subscriptionMoloMoloForms.get("moloMoloInsuredForms")?.value
        .firstname,
    ).toBe("John");
    expect(emitSpy).toHaveBeenCalledWith(true);
  });

  it("should emit false on error response", () => {
    const emitSpy = spyOn(component.handleEmailExitFormGoToNext, "emit");

    mockCustomerService.uniqueCustomerEmailValidators.and.returnValue(
      throwError(() => new Error("Service error")),
    );

    component.checkCustomerEmailValidators("error@example.com");

    expect(emitSpy).toHaveBeenCalledWith(false);
  });
});
