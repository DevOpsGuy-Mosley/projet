import { ComponentFixture, TestBed, waitForAsync } from "@angular/core/testing";

import { MoloMoloInsuredFormsComponent } from "./molo-molo-insured-forms.component";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { DatePipe } from "@angular/common";
import {
  TranslateFakeLoader,
  TranslateLoader,
  TranslateModule,
} from "@ngx-translate/core";
import { CdkStepper } from "@angular/cdk/stepper";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import {
  BeneficiaryFormGroup,
  Gender,
  PaymentMethod,
  RelationshipCode,
} from "&app/agent-modules/models/molo-molo.module";
import { FILES } from "&app/@shares/constants";
import { By } from "@angular/platform-browser";
import { SimpleChanges } from "@angular/core";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { of } from "rxjs";
import {
  CustomerUpdateDTO,
  Matrimonialstatus,
} from "&app/agent-modules/models";
import { TranslationService } from "&app/@core/utils";
import { MessageService } from "primeng/api";
import { MAT_DATE_LOCALE, MatNativeDateModule } from "@angular/material/core";
import { mockMatDatepickerInput } from "&app/@shares/mocks";
import {
  MatDatepickerInput,
  MatDatepickerModule,
} from "@angular/material/datepicker";
import { MatStepperModule } from "@angular/material/stepper";

const mockFormData = {
  customerID: "",
  firstname: "John",
  lastname: "Doe",
  birthdate: "1990-01-01",
  birthplace: "Cityville",
  phone: "0123456789",
  matrimonialstatus: Matrimonialstatus.single,
  idCardType: "passport",
  idNumber: "A12345678",
  gender: "male",
  uploadIdDocument: {
    name: "id_card.jpg",
    type: "image/jpeg",
    content: "base64encodedstring==",
    doctype: 4,
  }, // example FILES object
  address: "123 Main St",
  postalAddress: "P.O. Box 456",
  accountNumber: 12345678,
  agentCode: "AG001",
  profession: "Engineer",
  employer: "Company Inc.",
  rib: "9876543210",
  idDiapazon: "123",
};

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

describe("MoloMoloInsuredFormsComponent", () => {
  let component: MoloMoloInsuredFormsComponent;
  let fixture: ComponentFixture<MoloMoloInsuredFormsComponent>;

  let uploadServiceMock: { uploadFileByAsync: jasmine.Spy };
  let customerServiceMock: jasmine.SpyObj<CustomerServiceService>;

  beforeEach(async () => {
    customerServiceMock = jasmine.createSpyObj("CustomerService", [
      "updateCustomer",
    ]);
    const translationSpy = jasmine.createSpyObj("TranslationService", [
      "handleTranslateMessage",
    ]);
    const messageSpy = jasmine.createSpyObj("MessageService", ["add"]);
    uploadServiceMock = {
      uploadFileByAsync: jasmine.createSpy("uploadFileByAsync").and.returnValue(
        Promise.resolve({
          name: "testfile",
          content: "data:image/png;base64,testcontent",
          doctype: 4,
        }),
      ),
    };

    await TestBed.configureTestingModule({
      imports: [
        MoloMoloInsuredFormsComponent,
        ReactiveFormsModule,
        HttpClientTestingModule,
        MatFormFieldModule,
        MatInputModule,
        MatDatepickerModule,
        MatNativeDateModule,
        BrowserAnimationsModule,
        MatStepperModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader,
          },
        }),
      ],
      providers: [
        FormBuilder,
        ValidateDateOfBirthService,
        DatePipe,
        { provide: MAT_DATE_LOCALE, useValue: "fr" },
        { provide: MatDatepickerInput, useValue: mockMatDatepickerInput },
        { provide: CdkStepper, useValue: {} },

        { provide: "uploadService", useValue: uploadServiceMock },
        { provide: CustomerServiceService, useValue: customerServiceMock },
        { provide: TranslationService, useValue: translationSpy },
        { provide: MessageService, useValue: messageSpy },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(MoloMoloInsuredFormsComponent);
    component = fixture.componentInstance;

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

  it("should render form with id", () => {
    const formElement = fixture.debugElement.query(
      By.css("form#molo-molo-insured-forms"),
    );
    expect(formElement).toBeTruthy();
  });

  it('should have nested form group "moloMoloInsuredForms"', () => {
    const nestedGroup = component.subscriptionMoloMoloForms.get(
      "moloMoloInsuredForms",
    );
    expect(nestedGroup).toBeTruthy();
    expect(nestedGroup instanceof FormGroup).toBeTrue();
  });

  it("should update isEditable based on isEmailExit", () => {
    const changes: SimpleChanges = {
      isEmailExit: {
        currentValue: true,
        previousValue: false,
        firstChange: true,
        isFirstChange: () => true,
      },
    };

    component.ngOnChanges(changes);
    expect(component.isEditable).toBe(false);

    changes.isEmailExit.currentValue = false;
    component.ngOnChanges(changes);
    expect(component.isEditable).toBe(true);
  });

  it("should set moloMoloInsuredForms in ngAfterViewInit", () => {
    component.ngAfterViewInit();
    expect(component.moloMoloInsuredForms).toBeTruthy();
  });

  it("should return form_firstname_warning if firstname is required and touched or dirty", () => {
    const firstnameControl = component.subscriptionMoloMoloForms.get(
      "moloMoloInsuredForms.firstname",
    );
    firstnameControl.markAsTouched();
    firstnameControl.setErrors({ required: true });

    expect(component.firstnameControlErrors).toBe("form_firstname_warning");
  });

  it("should return undefined if firstname is not required", () => {
    const firstnameControl = component.subscriptionMoloMoloForms.get(
      "moloMoloInsuredForms.firstname",
    );
    firstnameControl.setErrors(null);

    expect(component.firstnameControlErrors).toBeUndefined();
  });

  it("should display the translated title", () => {
    const titleElement = fixture.debugElement.query(
      By.css("#insure-form-title"),
    ).nativeElement;
    expect(titleElement.textContent.trim()).toBe(
      "molo_molo_insured_form_title",
    );
  });

  it("should display the translated upload document name", () => {
    const inputElement = fixture.debugElement.query(
      By.css("input[id='uploadIdDocumentName']"),
    ).nativeElement;
    expect(inputElement.value).toBe("uploadIdDocument");
  });

  it("should display the image with correct attributes", () => {
    const imgElement = fixture.debugElement.query(
      By.css("#product-voyage-image"),
    ).nativeElement;
    expect(imgElement).toBeTruthy();
    expect(imgElement.getAttribute("src")).toBe("assets\\images\\upload.svg");
    expect(imgElement.getAttribute("alt")).toBe("upload");
    expect(imgElement.getAttribute("width")).toBe("30");
  });

  it("should display the correct button text based on isEditable", () => {
    component.isEditable = true;
    component.isEmailExit = true;
    fixture.detectChanges(); // Ensure change detection is triggered

    const buttonEditElement = fixture.debugElement.query(
      By.css("#btn-edit"),
    ).nativeElement;
    expect(buttonEditElement.textContent.trim()).toBe("Modifier");

    component.isEditable = false;
    fixture.detectChanges(); // Ensure change detection is triggered
    const buttonElementSetEdit = fixture.debugElement.query(
      By.css("button[id='btn-set-edit']"),
    ).nativeElement;
    expect(buttonElementSetEdit.textContent.trim()).toBe("Editer");
  });

  it("should handle file upload and update form control", waitForAsync(() => {
    const mockEvent = new Event("change");

    component.handleUploadIdDocument(mockEvent).then(() => {
      expect(component.uploadIdDocumentName).toBe("uploadIdDocument");
      expect(
        component.subscriptionMoloMoloForms.get("moloMoloInsuredForms").value
          .uploadIdDocument,
      ).toEqual({
        name: "",
        content: "",
        doctype: 0,
      });
    });
  }));

  it("should set isEditable to true when onsetEdit is called", () => {
    expect(component.isEditable).toBeFalse();

    component.onsetEdit();

    expect(component.isEditable).toBeTrue();
  });

  it("should build CustomerUpdateDTO with formatted values", () => {
    component.subscriptionMoloMoloForms
      ?.get("moloMoloInsuredForms")
      ?.patchValue(mockFormData);
    spyOn(component as any, "formatBirthdate").and.callThrough();
    spyOn(component as any, "normalizeAccountNumber").and.callThrough();

    (component as any).onEdit();

    expect(component["formatBirthdate"]).toHaveBeenCalledWith("1990-01-01");
    expect(component["normalizeAccountNumber"]).toHaveBeenCalledWith(12345678);
  });

  it("should call updateCustomer and set isEditable to false on success", () => {
    component.subscriptionMoloMoloForms
      ?.get("moloMoloInsuredForms")
      ?.patchValue(mockFormData);
    component.subscriptionMoloMoloForms
      ?.get("emailExistForm")
      ?.patchValue({ email: "john.doe@example.com" });

    customerServiceMock.updateCustomer.and.returnValue(of({ success: true }));

    component.isEditable = true;
    component.onEdit();

    const moloMoloInsuredFormsData = component.subscriptionMoloMoloForms?.get(
      "moloMoloInsuredForms",
    ).value;
    const customerDetails = {
      ...moloMoloInsuredFormsData,
      email: "john.doe@example.com",
    };

    const customerData = {
      idDiapazon: 123, // Number

      customerDetails,
    } as CustomerUpdateDTO;

    expect(customerServiceMock.updateCustomer).toHaveBeenCalledWith(
      customerData,
    );

    expect(component.isEditable).toBeFalse();
  });

  it("should return warning key when lastname is required and touched", () => {
    // Arrange
    const formGroup = component.subscriptionMoloMoloForms.get(
      "moloMoloInsuredForms",
    ) as FormGroup;
    const lastnameControl = formGroup.get("lastname");

    lastnameControl.markAsTouched(); // or .markAsDirty()
    lastnameControl.setValue(""); // Ensure it's empty to trigger 'required'
    lastnameControl.setErrors({ required: true });

    // Act
    const errorKey = component.lastnameControlErrors;

    // Assert
    expect(errorKey).toBe("form_lastname_warning");
  });

  it("should return undefined when lastname has no errors", () => {
    const formGroup = component.subscriptionMoloMoloForms.get(
      "moloMoloInsuredForms",
    ) as FormGroup;
    const lastnameControl = formGroup.get("lastname");

    lastnameControl.setValue("John");
    lastnameControl.markAsTouched();
    lastnameControl.setErrors(null);

    const errorKey = component.lastnameControlErrors;

    expect(errorKey).toBeUndefined();
  });

  it('should return "birth_date_warning" when birthdate is required and touched', () => {
    const birthdateControl = component.subscriptionMoloMoloForms
      .get("moloMoloInsuredForms")
      ?.get("birthdate");

    birthdateControl?.setErrors({ required: true });
    birthdateControl?.markAsTouched();

    expect(component.birthdateControlErrors).toBe("birth_date_warning");
  });

  it("should return undefined when birthdate has no error", () => {
    const birthdateControl = component.subscriptionMoloMoloForms
      .get("moloMoloInsuredForms")
      ?.get("birthdate");

    birthdateControl?.setValue("2023-01-01");
    birthdateControl?.markAsTouched();
    birthdateControl?.setErrors(null);

    expect(component.birthdateControlErrors).toBeUndefined();
  });

  it("should return undefined when birthdate has error but is not touched or dirty", () => {
    const birthdateControl = component.subscriptionMoloMoloForms
      .get("moloMoloInsuredForms")
      ?.get("birthdate");

    birthdateControl?.setErrors({ required: true });
    birthdateControl?.markAsUntouched();
    birthdateControl?.markAsPristine();

    expect(component.birthdateControlErrors).toBeUndefined();
  });

  it('should return "req_field" when phone is required and touched', () => {
    const phoneControl = component.subscriptionMoloMoloForms
      .get("moloMoloInsuredForms")
      ?.get("phone");

    phoneControl?.setErrors({ required: true });
    phoneControl?.markAsTouched();

    expect(component.phoneNoFormControlErrors).toBe("req_field");
  });

  it('should return "allow_only_number_warning" when phone has pattern error and is dirty', () => {
    const phoneControl = component.subscriptionMoloMoloForms
      .get("moloMoloInsuredForms")
      ?.get("phone");

    phoneControl?.setErrors({ pattern: true });
    phoneControl?.markAsDirty();

    expect(component.phoneNoFormControlErrors).toBe(
      "allow_only_number_warning",
    );
  });

  it('should return "phone_number_warning" when phone has minlength error and is dirty', () => {
    const phoneControl = component.subscriptionMoloMoloForms
      .get("moloMoloInsuredForms")
      ?.get("phone");

    phoneControl?.setErrors({
      minlength: { requiredLength: 10, actualLength: 5 },
    });
    phoneControl?.markAsDirty();

    expect(component.phoneNoFormControlErrors).toBe("phone_number_warning");
  });

  it("should return undefined when phone is valid", () => {
    const phoneControl = component.subscriptionMoloMoloForms
      .get("moloMoloInsuredForms")
      ?.get("phone");

    phoneControl?.setValue("0123456789");
    phoneControl?.markAsTouched();
    phoneControl?.setErrors(null);

    expect(component.phoneNoFormControlErrors).toBeUndefined();
  });

  it("should return undefined when phone has errors but not touched or dirty", () => {
    const phoneControl = component.subscriptionMoloMoloForms
      .get("moloMoloInsuredForms")
      ?.get("phone");

    phoneControl?.setErrors({ required: true });
    phoneControl?.markAsPristine();
    phoneControl?.markAsUntouched();

    expect(component.phoneNoFormControlErrors).toBeUndefined();
  });

  it('should return "id_card_type_warning" when idCardType is required and touched', () => {
    const control = component.subscriptionMoloMoloForms.get(
      "moloMoloInsuredForms.idCardType",
    );

    control?.setErrors({ required: true });
    control?.markAsTouched();

    expect(component.idCardTypeControlErrors).toBe("id_card_type_warning");
  });

  it('should return "id_card_type_warning" when idCardType is required and dirty', () => {
    const control = component.subscriptionMoloMoloForms.get(
      "moloMoloInsuredForms.idCardType",
    );

    control?.setErrors({ required: true });
    control?.markAsDirty();

    expect(component.idCardTypeControlErrors).toBe("id_card_type_warning");
  });

  it("should return undefined when idCardType is valid", () => {
    const control = component.subscriptionMoloMoloForms.get(
      "moloMoloInsuredForms.idCardType",
    );

    control?.setValue("passport");
    control?.markAsTouched();
    control?.setErrors(null);

    expect(component.idCardTypeControlErrors).toBeUndefined();
  });

  it("should return undefined when idCardType has errors but not touched or dirty", () => {
    const control = component.subscriptionMoloMoloForms.get(
      "moloMoloInsuredForms.idCardType",
    );

    control?.setErrors({ required: true });
    control?.markAsPristine();
    control?.markAsUntouched();

    expect(component.idCardTypeControlErrors).toBeUndefined();
  });

  it('should return "id_number_warning" when idNumber is required and touched', () => {
    const control = component.subscriptionMoloMoloForms.get(
      "moloMoloInsuredForms.idNumber",
    );
    control?.setErrors({ required: true });
    control?.markAsTouched();

    expect(component.idNumberControlErrors).toBe("id_number_warning");
  });

  it('should return "id_number_warning" when idNumber is required and dirty', () => {
    const control = component.subscriptionMoloMoloForms.get(
      "moloMoloInsuredForms.idNumber",
    );
    control?.setErrors({ required: true });
    control?.markAsDirty();

    expect(component.idNumberControlErrors).toBe("id_number_warning");
  });

  it("should return undefined when idNumber is valid", () => {
    const control = component.subscriptionMoloMoloForms.get(
      "moloMoloInsuredForms.idNumber",
    );
    control?.setValue("123456789");
    control?.markAsTouched();
    control?.setErrors(null);

    expect(component.idNumberControlErrors).toBeUndefined();
  });

  it("should return undefined when idNumber has errors but not touched or dirty", () => {
    const control = component.subscriptionMoloMoloForms.get(
      "moloMoloInsuredForms.idNumber",
    );
    control?.setErrors({ required: true });
    control?.markAsPristine();
    control?.markAsUntouched();

    expect(component.idNumberControlErrors).toBeUndefined();
  });

  it('should return "req_field" when gender is required and touched', () => {
    const control = component.subscriptionMoloMoloForms.get(
      "moloMoloInsuredForms.gender",
    );
    control?.setErrors({ required: true });
    control?.markAsTouched();
    expect(component.genderControlErrors).toBe("req_field");
  });

  it('should return "req_field" when gender is required and dirty', () => {
    const control = component.subscriptionMoloMoloForms.get(
      "moloMoloInsuredForms.gender",
    );
    control?.setErrors({ required: true });
    control?.markAsDirty();
    expect(component.genderControlErrors).toBe("req_field");
  });

  it("should return undefined when gender is valid", () => {
    const control = component.subscriptionMoloMoloForms.get(
      "moloMoloInsuredForms.gender",
    );
    control?.setValue("male");
    control?.setErrors(null);
    control?.markAsTouched();
    expect(component.genderControlErrors).toBeUndefined();
  });

  it("should return undefined when gender has error but is neither touched nor dirty", () => {
    const control = component.subscriptionMoloMoloForms.get(
      "moloMoloInsuredForms.gender",
    );
    control?.setErrors({ required: true });
    control?.markAsPristine();
    control?.markAsUntouched();
    expect(component.genderControlErrors).toBeUndefined();
  });

  it('should return "maritalstatus_warning" when required error and touched', () => {
    const control = component.subscriptionMoloMoloForms.get(
      "moloMoloInsuredForms.matrimonialstatus",
    );
    control?.setErrors({ required: true });
    control?.markAsTouched();

    expect(component.matrimonialstatusControlErrors).toBe(
      "maritalstatus_warning",
    );
  });

  it('should return "maritalstatus_warning" when required error and dirty', () => {
    const control = component.subscriptionMoloMoloForms.get(
      "moloMoloInsuredForms.matrimonialstatus",
    );
    control?.setErrors({ required: true });
    control?.markAsDirty();

    expect(component.matrimonialstatusControlErrors).toBe(
      "maritalstatus_warning",
    );
  });

  it("should return undefined when there is no error", () => {
    const control = component.subscriptionMoloMoloForms.get(
      "moloMoloInsuredForms.matrimonialstatus",
    );
    control?.setValue("single");
    control?.setErrors(null);
    control?.markAsTouched();

    expect(component.matrimonialstatusControlErrors).toBeUndefined();
  });

  it("should return undefined if not touched or dirty even with error", () => {
    const control = component.subscriptionMoloMoloForms.get(
      "moloMoloInsuredForms.matrimonialstatus",
    );
    control?.setErrors({ required: true });
    control?.markAsPristine();
    control?.markAsUntouched();

    expect(component.matrimonialstatusControlErrors).toBeUndefined();
  });

  it('should return "birth_place_warning" when required error and touched', () => {
    const control = component.subscriptionMoloMoloForms.get(
      "moloMoloInsuredForms.birthplace",
    );
    control?.setErrors({ required: true });
    control?.markAsTouched();

    expect(component.birthplaceControlErrors).toBe("birth_place_warning");
  });

  it('should return "birth_place_warning" when required error and dirty', () => {
    const control = component.subscriptionMoloMoloForms.get(
      "moloMoloInsuredForms.birthplace",
    );
    control?.setErrors({ required: true });
    control?.markAsDirty();

    expect(component.birthplaceControlErrors).toBe("birth_place_warning");
  });

  it("should return undefined when there are no errors", () => {
    const control = component.subscriptionMoloMoloForms.get(
      "moloMoloInsuredForms.birthplace",
    );
    control?.setValue("Valid City");
    control?.setErrors(null);
    control?.markAsTouched();

    expect(component.birthplaceControlErrors).toBeUndefined();
  });

  it("should return undefined when error exists but not touched or dirty", () => {
    const control = component.subscriptionMoloMoloForms.get(
      "moloMoloInsuredForms.birthplace",
    );
    control?.setErrors({ required: true });
    control?.markAsUntouched();
    control?.markAsPristine();

    expect(component.birthplaceControlErrors).toBeUndefined();
  });

  it("should render the Previous button", () => {
    const prevButton = fixture.debugElement.query(By.css("#previousbtnview"));
    expect(prevButton).toBeTruthy();
  });

  it("should disable the Next button when form is invalid", () => {
    const nextButton = fixture.debugElement.query(
      By.css("[matStepperNext]"),
    ).nativeElement;
    expect(nextButton.disabled).toBeTrue();
  });

  it("should enable the Next button when form is valid", () => {
    const control = component.subscriptionMoloMoloForms.get(
      "moloMoloInsuredForms.lastname",
    );
    component.subscriptionMoloMoloForms
      ?.get("moloMoloInsuredForms")
      ?.patchValue(mockFormData);
    control?.markAsDirty();
    fixture.detectChanges();

    const nextButton = fixture.debugElement.query(
      By.css("[matStepperNext]"),
    ).nativeElement;
    expect(nextButton.disabled).toBeFalse();
  });
});
