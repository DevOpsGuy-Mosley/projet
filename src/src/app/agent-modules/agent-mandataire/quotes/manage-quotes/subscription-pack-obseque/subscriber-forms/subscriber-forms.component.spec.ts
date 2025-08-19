import { ComponentFixture, TestBed } from "@angular/core/testing";

import { SubscriberFormsComponent } from "./subscriber-forms.component";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { FILES } from "&app/@shares/constants";
import { By } from "@angular/platform-browser";
import { TranslateModule, TranslateService } from "@ngx-translate/core";
import {
  BrowserAnimationsModule,
  NoopAnimationsModule,
} from "@angular/platform-browser/animations";
import { UploadFilesService } from "&app/@core/services/upload-files/upload-files.service";
import {
  MatDatepickerInput,
  MatDatepickerModule,
} from "@angular/material/datepicker";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MAT_DATE_LOCALE, MatNativeDateModule } from "@angular/material/core";
import { mockMatDatepickerInput } from "&app/@shares/mocks";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { MatStepperModule } from "@angular/material/stepper";
import { CdkStepper } from "@angular/cdk/stepper";

const mockFileData = {
  doctype: 4,
  name: "id-card.png",
  content: "data:image/png;base64,ABC123",
};

// const mockSubscriberFormsData = {
//   identityDocType: "CNI",
//   identityDoc: mockFileData,
//   subscriberFullname: "John",
//   subscriberPhone: "0105480235",
//   subscriberEmail: "john@gmail.com",
//   subscriberPartNumber: "0",
//   subscriberDateOfBirth: "10/08/20205",
//   subscriberProfesion: "Dev",
// };

describe("SubscriberFormsComponent", () => {
  let component: SubscriberFormsComponent;
  let fixture: ComponentFixture<SubscriberFormsComponent>;
  let formBuilder: FormBuilder;
  let translate: TranslateService;

  let UploadFilesServiceSpyObj: jasmine.SpyObj<UploadFilesService>;
  let validateDateOfBirthServiceSpy: jasmine.SpyObj<ValidateDateOfBirthService>;

  beforeEach(async () => {
    const UploadFilesServiceSpy = jasmine.createSpyObj("UploadFilesService", [
      "uploadFileByAsync",
    ]);

    validateDateOfBirthServiceSpy = jasmine.createSpyObj(
      "ValidateDateOfBirthService",
      ["packObsequeDateOfBirthMinAsDate", "dateOfBirthMaxAsDAte"],
    );

    await TestBed.configureTestingModule({
      imports: [
        SubscriberFormsComponent,
        ReactiveFormsModule,
        MatDatepickerModule,
        MatNativeDateModule,
        MatFormFieldModule,
        MatInputModule,
        MatStepperModule,
        NoopAnimationsModule,
        BrowserAnimationsModule,
        TranslateModule.forRoot({}),
      ],
      providers: [
        { provide: UploadFilesService, useValue: UploadFilesServiceSpy },
        { provide: MAT_DATE_LOCALE, useValue: "fr" },
        { provide: MatDatepickerInput, useValue: mockMatDatepickerInput },
        {
          provide: CdkStepper,
          useValue: jasmine.createSpyObj("CdkStepper", ["next", "previous"]),
        },
        {
          provide: ValidateDateOfBirthService,
          useValue: validateDateOfBirthServiceSpy,
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(SubscriberFormsComponent);
    component = fixture.componentInstance;

    formBuilder = TestBed.inject(FormBuilder);
    translate = TestBed.inject(TranslateService);
    UploadFilesServiceSpyObj = TestBed.inject(
      UploadFilesService,
    ) as jasmine.SpyObj<UploadFilesService>;

    translate.setTranslation("en", {
      download_identity_document: "Download ID Document",
    });
    translate.use("en");

    component.subscriptionPackObsequeForms = formBuilder.group({
      subscriberForms: formBuilder.group({
        identityDocType: ["", Validators.required],
        identityDoc: [FILES, Validators.required],
        subscriberFullname: ["", Validators.required],
        subscriberPhone: ["", Validators.required],
        subscriberEmail: ["", Validators.required],
        subscriberPartNumber: ["", Validators.required],
        subscriberDateOfBirth: ["", Validators.required],
        subscriberProfesion: ["", Validators.required],
      }),
      insuredMedicalQuestionnaireForms: formBuilder.group({
        insuredSizes: [0, Validators.required],
        insuredWeight: [0, Validators.required],
        hasHeartHistory: ["", Validators.required],
        seriousIllnesses: ["", Validators.required],
        hasDiabetes: ["", Validators.required],
        diabetesDisease: ["", Validators.required],
        hasBronchopulmonaryDisease: ["", Validators.required],
        bronchopulmonaryDisease: ["", Validators.required],
        hasBloodDisease: ["", Validators.required],
        bloodDisease: ["", Validators.required],
        hasHepatitis: ["", Validators.required],
        hasAllergiesAndAsthme: ["", Validators.required],
        hasHeartProblems: ["", Validators.required],
        heartProblems: ["", Validators.required],
        hasGynecologicalDiseases: ["", Validators.required],
        hasMetabolicDiseases: ["", Validators.required],
      }),
    });
    fixture.detectChanges();
  });

  const getControl = (path: string) =>
    component.subscriptionPackObsequeForms.get(`subscriberForms.${path}`)!;

  const getSubscriberGroup = () =>
    component.subscriptionPackObsequeForms.get("subscriberForms")!;

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  describe("Form creation and validation", () => {
    it("should create subscriberForms group", () => {
      expect(component.subscriptionPackObsequeForms).toBeTruthy();
      expect(getSubscriberGroup()).toBeTruthy();
    });

    it("should be invalid when required fields are empty", () => {
      expect(getSubscriberGroup().valid).toBeFalse();
    });

    // it("should be valid when required fields are filled", () => {
    //   getSubscriberGroup().patchValue(mockSubscriberFormsData);
    //   expect(getSubscriberGroup().valid).toBeTrue();
    // });
  });

  describe("Template rendering", () => {
    it("should render the form container", () => {
      expect(
        fixture.debugElement.query(By.css(".from-group-container")),
      ).toBeTruthy();
      expect(
        fixture.debugElement.query(By.css("#subscriber-form-title")),
      ).toBeTruthy();
    });

    it("should render container with proper classes", () => {
      const container = fixture.debugElement.query(
        By.css(".download-identity-document-container"),
      );
      expect(container).toBeTruthy();
      expect(container.nativeElement.classList).toContain("form-group");
    });

    it("should render h5 with id and classes", () => {
      const h5 = fixture.debugElement.query(By.css("#subscriber-form-title"));
      expect(h5).toBeTruthy();
      expect(h5.nativeElement.classList).toContain("title");
      expect(h5.nativeElement.classList).toContain("text-start");
    });

    it("should render translated text", () => {
      const h5 = fixture.debugElement.query(By.css("#subscriber-form-title"));
      expect(h5.nativeElement.textContent.trim()).toBe("Download ID Document");
    });
  });

  /** ==============================
   *  ID CARD TYPE ERRORS
   * ============================== */
  describe("ID Card Type control", () => {
    let control: any;

    beforeEach(() => {
      control = getControl("identityDocType");
    });

    it("should return undefined if control untouched and empty", () => {
      expect(component.idCardTypeControlErrors).toBeUndefined();
      expect(control.errors?.["required"]).toBeTruthy();
    });

    it("should return id_card_type_warning if control touched and empty", () => {
      control.markAsTouched();
      fixture.detectChanges();
      expect(component.idCardTypeControlErrors).toBe("id_card_type_warning");
    });

    it("should return undefined if control has a value", () => {
      control.setValue("Passport");
      control.markAsDirty();
      fixture.detectChanges();
      expect(component.idCardTypeControlErrors).toBeUndefined();
    });
  });

  /** ==============================
   *  FILE UPLOAD
   * ============================== */
  describe("File upload", () => {
    it("should call uploadFileByAsync and set name on success", async () => {
      const mockEvent = new Event("change");
      UploadFilesServiceSpyObj.uploadFileByAsync.and.resolveTo(mockFileData);

      await component.handleUploadIdDocument(mockEvent);

      expect(UploadFilesServiceSpyObj.uploadFileByAsync).toHaveBeenCalledWith(
        mockEvent,
      );
      expect(component.uploadIdDocumentName).toBe("id-card.png");
    });

    it("should handle failure gracefully", async () => {
      const mockEvent = new Event("change");
      const error = new Error("Upload failed");

      spyOn(console, "error");
      UploadFilesServiceSpyObj.uploadFileByAsync.and.rejectWith(error);

      await component.handleUploadIdDocument(mockEvent);

      expect(UploadFilesServiceSpyObj.uploadFileByAsync).toHaveBeenCalledWith(
        mockEvent,
      );
      expect(console.error).toHaveBeenCalledWith("File upload failed:", error);
    });
  });

  /** ==============================
   *  FULLNAME ERRORS
   * ============================== */
  describe("Subscriber fullname control", () => {
    let control: any;

    beforeEach(() => {
      control = getControl("subscriberFullname");
    });

    it("should return undefined if valid", () => {
      control.setValue("John Doe");
      control.markAsTouched();
      expect(component.fullnameErrors).toBeUndefined();
    });

    it("should return undefined if error but untouched", () => {
      control.setValue("");
      expect(component.fullnameErrors).toBeUndefined();
    });

    it("should return warning if invalid and touched", () => {
      control.setValue("");
      control.markAsTouched();
      expect(component.fullnameErrors).toBe("fullname_warning_message");
    });

    it("should return warning if invalid and dirty", () => {
      control.setValue("");
      control.markAsDirty();
      expect(component.fullnameErrors).toBe("fullname_warning_message");
    });
  });
  describe("Subscriber subscriberPhone control", () => {
    let control: any;

    beforeEach(() => {
      control = getControl("subscriberPhone");
    });

    const setErrorState = (errors: any, touched = true) => {
      control.setErrors(errors);
      if (touched) control.markAsTouched();
      fixture.detectChanges();
    };

    it("should return undefined if valid", () => {
      control.setValue("0556890013");
      control.markAsTouched();
      expect(component.subscriberPhoneErrors).toBeUndefined();
    });

    it("should return undefined when control has errors but untouched", () => {
      setErrorState({ required: true }, false);
      expect(component.subscriberPhoneErrors).toBeUndefined();
    });

    const errorCases = [
      { error: { required: true }, expected: "req_field" },
      { error: { pattern: true }, expected: "allow_only_number_warning" },
      {
        error: { minlength: { requiredLength: 10, actualLength: 5 } },
        expected: "phone_number_warning",
      },
    ];

    errorCases.forEach(({ error, expected }) => {
      it(`should return '${expected}' when ${Object.keys(error)[0]} error`, () => {
        setErrorState(error);
        expect(component.subscriberPhoneErrors).toBe(expected);
      });
    });
  });
  describe("Subscriber fullname control", () => {
    // let control: any;

    const getControl = () =>
      component.subscriptionPackObsequeForms.get(
        "subscriberForms.subscriberDateOfBirth",
      )!;

    const setErrorState = (errors: any, touched = true) => {
      const control = getControl();
      control.setErrors(errors);
      if (touched) control.markAsTouched();
      fixture.detectChanges();
    };

    it("should create the form control", () => {
      expect(getControl()).toBeTruthy();
    });

    it("should return undefined if untouched and empty", () => {
      const control = getControl();
      expect(component.dateOfBirthInsuredErrors).toBeUndefined();
      expect(control.errors?.["required"]).toBeTruthy();
    });

    it("should return required error if touched and empty", () => {
      const control = getControl();
      control.markAsTouched();
      fixture.detectChanges();
      expect(component.dateOfBirthInsuredErrors).toBe(
        "date_of_birth_insured_warning_message",
      );
    });
    it("should return min warning if touched and min error exists", () => {
      setErrorState({
        min: { min: new Date(), actual: new Date("2000-01-01") },
      });
      expect(component.dateOfBirthInsuredErrors).toBe(
        "pack_obseque_birth_date_insured_max_warning_message",
      );
    });

    it("should return undefined if control is untouched and empty", () => {
      const control = getControl();
      expect(component.dateOfBirthInsuredErrors).toBeUndefined();
      expect(control.errors?.["required"]).toBeTruthy();
    });

    it("should return required warning if touched and empty", () => {
      setErrorState({ required: true });
      expect(component.dateOfBirthInsuredErrors).toBe(
        "date_of_birth_insured_warning_message",
      );
    });

    it("should return min warning if touched and min error exists", () => {
      setErrorState({
        min: { min: new Date(), actual: new Date("2000-01-01") },
      });
      expect(component.dateOfBirthInsuredErrors).toBe(
        "pack_obseque_birth_date_insured_max_warning_message",
      );
    });

    it("should return max warning if touched and max error exists", () => {
      setErrorState({
        max: { max: new Date(), actual: new Date("2100-01-01") },
      });
      expect(component.dateOfBirthInsuredErrors).toBe(
        "pack_obseque_birth_date_insured_min_warning_message",
      );
    });

    it("should return undefined if control is valid", () => {
      const control = getControl();
      control.setValue("18/08/2025");
      control.markAsDirty();
      fixture.detectChanges();
      expect(component.dateOfBirthInsuredErrors).toBeUndefined();
    });
  });

  describe("Subscriber fullname control", () => {
    // let control: any;

    const getControl = () =>
      component.subscriptionPackObsequeForms.get(
        "subscriberForms.subscriberEmail",
      )!;

    const setErrorState = (errors: any, touched = true, dirty = true) => {
      const control = getControl();
      control.setErrors(errors);
      if (touched) control.markAsTouched();
      if (dirty) control.markAsDirty();
      fixture.detectChanges();
    };

    it("should return 'email_required' if required error and touched/dirty", () => {
      setErrorState({ required: true });
      expect(component.subscriberEmailErrors).toBe("email_required");
    });

    it("should return 'emailvalide_warning' if email error and touched/dirty", () => {
      setErrorState({ email: true });
      expect(component.subscriberEmailErrors).toBe("emailvalide_warning");
    });

    it("should return undefined if control is valid", () => {
      const control = getControl();
      control.setValue("test@example.com");
      control.markAsDirty();
      fixture.detectChanges();

      expect(component.subscriberEmailErrors).toBeUndefined();
    });

    it("should return 'email_required' if untouched and has errors", () => {
      setErrorState({ required: true }, false, false);
      expect(component.subscriberEmailErrors).toBe("email_required");
    });
  });

  describe("Subscriber subscriberPartNumber control", () => {
    let control: any;

    beforeEach(() => {
      control = getControl("subscriberPartNumber");
    });

    it("should return undefined if valid", () => {
      control.setValue("AW012457896");
      control.markAsTouched();
      expect(component.subscriberPartNumberErrors).toBeUndefined();
    });

    it("should return undefined if error but untouched", () => {
      control.setValue("");
      expect(component.subscriberPartNumberErrors).toBeUndefined();
    });

    it("should return warning if invalid and touched", () => {
      control.setValue("");
      control.markAsTouched();
      expect(component.subscriberPartNumberErrors).toBe("req_field");
    });

    it("should return warning if invalid and dirty", () => {
      control.setValue("");
      control.markAsDirty();
      expect(component.subscriberPartNumberErrors).toBe("req_field");
    });
  });
});
