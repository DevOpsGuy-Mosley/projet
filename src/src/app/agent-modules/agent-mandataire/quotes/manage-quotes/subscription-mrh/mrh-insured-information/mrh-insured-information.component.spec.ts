import { ComponentFixture, TestBed } from "@angular/core/testing";

import { MrhInsuredInformationComponent } from "./mrh-insured-information.component";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import { TranslateModule, TranslateService } from "@ngx-translate/core";
import { MatIconModule } from "@angular/material/icon";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import {
  MatDatepickerInput,
  MatDatepickerModule,
} from "@angular/material/datepicker";
import { CustomDateAdapter } from "&app/@shares/mocks/CustomDateAdapterL";
import {
  MAT_DATE_FORMATS,
  DateAdapter,
  MatNativeDateModule,
} from "@angular/material/core";
import { MatToolbarModule } from "@angular/material/toolbar";
import { By } from "@angular/platform-browser";
import { HarnessLoader } from "@angular/cdk/testing";
import { TestbedHarnessEnvironment } from "@angular/cdk/testing/testbed";
import { MatSelectHarness } from "@angular/material/select/testing";
import { DebugElement, EventEmitter } from "@angular/core";

const mockMatDatepickerInput = {
  dateInput: new EventEmitter<Date>(),
  _formatValue: jasmine.createSpy("_formatValue"),
};

describe("MrhInsuredInformationComponent", () => {
  let component: MrhInsuredInformationComponent;
  let fixture: ComponentFixture<MrhInsuredInformationComponent>;
  let formBuilder: FormBuilder;
  let loader: HarnessLoader;
  let translateService: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MrhInsuredInformationComponent],
      providers: [
        DateAdapter,
        { provide: MAT_DATE_FORMATS, useValue: {} },
        { provide: MatDatepickerInput, useValue: mockMatDatepickerInput },
        { provide: DateAdapter, useClass: CustomDateAdapter },
      ],
      imports: [
        ReactiveFormsModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        BrowserAnimationsModule,
        MatIconModule,
        MatDatepickerModule,
        MatDatepickerModule,
        MatNativeDateModule,
        MatToolbarModule,
        TranslateModule.forRoot(),
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MrhInsuredInformationComponent);
    component = fixture.componentInstance;
    formBuilder = TestBed.inject(FormBuilder);
    loader = TestbedHarnessEnvironment.loader(fixture);
    translateService = TestBed.inject(TranslateService);

    // Set the translation manually if using the TranslateFakeLoader
    translateService.setTranslation("fr", {
      title: "Titre",
      title_warning_message: "Veuillez sélectionner le titre",
      full_name: "Nom et prénoms",
      fullname_warning_message: "Veuillez saisir le nom et prénom",
      phone_no: "Numéro de téléphone",
      phone_warning_message: "Veuillez saisir le numéro de téléphone",
      phone_number_warning: "Veuillez saisir le numéro téléphone à 10 chiffres",
      email: "E-mail",
      email_required: "L'e-mail est obligatoire",
      dob: "Date de naissance",
      commune_warning_message: "Veuillez sélectionner la commune",
      exact_location: "Localisation exacte",
      exact_location_warning_message: "Veuillez saisir la localité exacte",
      part_type_warning_message: "Veuillez sélectionner le type de pièce",
      part_no: "Numéro de pièce",
      part_no_warning_message: "Veuillez saisir numéro de pièce",
    });
    translateService.use("fr");

    component.subscriptionSteperForms = formBuilder.group({
      insuredInformationForms: formBuilder.group({
        title: ["", Validators.required],
        fullName: ["", Validators.required],
        phone: [
          "",
          [
            Validators.required,
            Validators.pattern("^[0-9]*$"),
            Validators.minLength(10),
            Validators.maxLength(10),
          ],
        ],
        email: ["", [Validators.required, Validators.email]],
        birthOfDate: ["", Validators.required],
        commune: ["", Validators.required],
        exactLocation: ["", Validators.required],
        partType: ["", Validators.required],
        partNo: ["", Validators.required],
        rectoPart: ["", Validators.required],
        backPart: ["", Validators.required],
      }),
    });

    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  describe("MRH insured forms view", () => {
    it("should bind the FormGroup to the form element", () => {
      const formElement = fixture.debugElement.query(
        By.css("#mrh-insured-information"),
      );

      expect(formElement).toBeTruthy();
      expect(
        component.subscriptionSteperForms.get("insuredInformationForms"),
      ).toBeTruthy();
    });

    describe("should title control", () => {
      it("should initialize  title controls and it  as valid if required and not selected", () => {
        const formGroup = component.subscriptionSteperForms.get(
          "insuredInformationForms",
        );
        const titleControl = formGroup?.get("title");

        const labelElement = fixture.debugElement.query(
          By.css("mat-label[for=titleLabel]"),
        );
        titleControl?.setValue("");

        expect(titleControl).toBeTruthy(); // Form control exists
        expect(titleControl?.valid).toBeFalse(); // Initially invalid due to required validator
        expect(labelElement.nativeElement.textContent).toBe("Titre");
        expect(titleControl?.valid).toBeFalse(); // Should be invalid initially
      });

      it(`should get titleErrors return "title-validation" when title is invalid and touched`, () => {
        const formGroup = component.subscriptionSteperForms.get(
          "insuredInformationForms",
        );
        const titleControl = formGroup?.get("title");

        titleControl?.markAsTouched();
        titleControl?.markAsDirty();
        titleControl?.setValue("");

        fixture.detectChanges();

        const formField = fixture.nativeElement as HTMLElement;
        const validationElement = formField.querySelector(
          `mat-error[data-testId="title-validation"]`,
        );
        expect(validationElement?.textContent.trim()).toBe(
          "Veuillez sélectionner le titre",
        );
      });

      it(`should get titleErrors return undefined when title is valid`, () => {
        const input = component.subscriptionSteperForms
          ?.get("insuredInformationForms")
          ?.get("title");
        // Set the control to be valid
        input?.setValue("MISTER");
        input?.markAsTouched();
        input?.markAsDirty();
        fixture.detectChanges(); // trigger change detection
        const formField = fixture.nativeElement as HTMLElement;
        const validationElement = formField.querySelector(
          `mat-error[data-testId="title-validation"]`,
        );
        expect(validationElement?.textContent).toBeUndefined();
      });

      it("should title select an option and update the form control value", async () => {
        const matSelect = await loader.getHarness(MatSelectHarness);
        await matSelect.open(); // Opens the dropdown

        const options = await matSelect.getOptions();
        await options[1].click(); // Select the second option
        fixture.detectChanges();
        const formGroup = component.subscriptionSteperForms.get(
          "insuredInformationForms",
        );
        const titleControl = formGroup?.get("title");

        expect(titleControl?.value).toBe(component.personalTitle[1].value);
        expect(titleControl?.valid).toBeTrue();
      });
    });

    describe("should fullname control", () => {
      it("should initialize  fullname controls and it  as valid if required and not selected", () => {
        const fullNameElement = fixture.nativeElement as HTMLElement;
        const label = fullNameElement.querySelector(
          "mat-label[for='fullName']",
        );
        const input = fullNameElement.querySelector(
          'input[formControlName="fullName"]',
        );

        const formGroup = component.subscriptionSteperForms.get(
          "insuredInformationForms",
        );
        const titleControl = formGroup?.get("title");

        expect(label).toBeTruthy();
        expect(input).toBeTruthy();
        expect(label?.textContent).toContain("Nom et prénoms");
        expect(titleControl?.valid).toBeFalse();
      });

      it(`should get fullnameErrors return "error message" when fullName is invalid and touched`, () => {
        const formGroup = component.subscriptionSteperForms.get(
          "insuredInformationForms",
        );
        const titleControl = formGroup?.get("fullName");

        titleControl?.markAsTouched();
        titleControl?.markAsDirty();
        titleControl?.setValue("");

        fixture.detectChanges();

        const formField = fixture.nativeElement as HTMLElement;
        const validationElement = formField.querySelector(
          `mat-error[data-testId="fullname-validation"]`,
        );
        expect(validationElement?.textContent.trim()).toBe(
          "Veuillez saisir le nom et prénom",
        );
      });

      it(`should get fullnameErrors return undefined when fullName is valid`, () => {
        const input = component.subscriptionSteperForms
          ?.get("insuredInformationForms")
          ?.get("fullName");
        // Set the control to be valid
        input?.setValue("Yao Fréderic");
        input?.markAsTouched();
        input?.markAsDirty();
        fixture.detectChanges(); // trigger change detection
        const formField = fixture.nativeElement as HTMLElement;
        const validationElement = formField.querySelector(
          `mat-error[data-testId="fullname-validation"]`,
        );
        expect(validationElement?.textContent).toBeUndefined();
      });
    });

    describe("should  phone number  control", () => {
      it("should initialize  phone number controls", () => {
        const fullNameElement = fixture.nativeElement as HTMLElement;
        const label = fullNameElement.querySelector("mat-label[for='phone']");
        const input = fullNameElement.querySelector(
          'input[formControlName="phone"]',
        );

        const formGroup = component.subscriptionSteperForms.get(
          "insuredInformationForms",
        );
        const titleControl = formGroup?.get("phone");

        expect(label).toBeTruthy();
        expect(input).toBeTruthy();
        expect(label?.textContent).toContain("Numéro de téléphone");
        expect(titleControl?.valid).toBeFalse();
      });

      it(`should get phoneErrors return "error message" when phone is invalid and touched`, () => {
        const formGroup = component.subscriptionSteperForms.get(
          "insuredInformationForms",
        );
        const titleControl = formGroup?.get("phone");

        titleControl?.setValue("");
        titleControl?.markAsTouched();
        titleControl?.markAsDirty();

        fixture.detectChanges();

        const formField = fixture.nativeElement as HTMLElement;
        const validationElement = formField.querySelector(
          `mat-error[data-testId="phone-validation"]`,
        );
        expect(validationElement?.textContent.trim()).toBe(
          "Veuillez saisir le numéro de téléphone",
        );
      });

      it('should return "phone number warning" when phone has an invalid pattern and is dirty', () => {
        const phoneControl = component.subscriptionSteperForms.get(
          "insuredInformationForms.phone",
        );
        phoneControl?.setValue("invalid"); // Set to a non-numeric string to trigger pattern error
        phoneControl?.markAsDirty();
        phoneControl?.updateValueAndValidity();
        fixture.detectChanges();

        expect(component.phoneErrors).toBe("phone_number_warning");
      });

      it(`should get phoneErrors return undefined when phone is valid`, () => {
        const input = component.subscriptionSteperForms
          ?.get("insuredInformationForms")
          ?.get("phone");
        // Set the control to be valid
        input?.setValue("1234567890");
        input?.markAsTouched();
        input?.markAsDirty();
        fixture.detectChanges(); // trigger change detection
        const formField = fixture.nativeElement as HTMLElement;
        const validationElement = formField.querySelector(
          `mat-error[data-testId="phone-validation"]`,
        );
        expect(validationElement?.textContent).toBeUndefined();
      });
    });

    describe("should  email control", () => {
      it("should initialize  email controls", () => {
        const fullNameElement = fixture.nativeElement as HTMLElement;
        const label = fullNameElement.querySelector("mat-label[for='email']");
        const input = fullNameElement.querySelector(
          'input[formControlName="email"]',
        );

        const formGroup = component.subscriptionSteperForms.get(
          "insuredInformationForms",
        );
        const titleControl = formGroup?.get("email");

        expect(label).toBeTruthy();
        expect(input).toBeTruthy();
        expect(label?.textContent).toContain("E-mail");
        expect(titleControl?.valid).toBeFalse();
      });

      it(`should get email Errors return "error message" when email is invalid and touched`, () => {
        const formGroup = component.subscriptionSteperForms.get(
          "insuredInformationForms",
        );
        const titleControl = formGroup?.get("email");

        titleControl?.setValue("");
        titleControl?.markAsTouched();
        titleControl?.markAsDirty();

        fixture.detectChanges();

        const formField = fixture.nativeElement as HTMLElement;
        const validationElement = formField.querySelector(
          `mat-error[data-testId="email-validation"]`,
        );
        expect(validationElement?.textContent.trim()).toBe(
          "L'e-mail est obligatoire",
        );
      });

      it('should return "email warning" when email has an invalid pattern and is dirty', () => {
        const phoneControl = component.subscriptionSteperForms.get(
          "insuredInformationForms.email",
        );
        phoneControl.errors["email"] = true;

        phoneControl?.setValue("invalid"); // Set to a non-numeric string to trigger pattern error
        phoneControl?.markAsDirty();
        phoneControl?.updateValueAndValidity();
        fixture.detectChanges();

        expect(component.emailErrors).toBe("emailvalide_warning");
      });

      it(`should get email errors return undefined when email is valid`, () => {
        const input = component.subscriptionSteperForms
          ?.get("insuredInformationForms")
          ?.get("email");
        // Set the control to be valid
        input?.setValue("wxxss@gmail.com");
        input?.markAsTouched();
        input?.markAsDirty();
        fixture.detectChanges(); // trigger change detection
        const formField = fixture.nativeElement as HTMLElement;
        const validationElement = formField.querySelector(
          `mat-error[data-testId="email-validation"]`,
        );
        expect(validationElement?.textContent).toBeUndefined();
      });
    });

    describe("should birthOfDate control testing", () => {
      // it("should initialize form with BirthOfDate control invalid", () => {
      //   const formGroup = component.subscriptionSteperForms.get(
      //     "insuredInformationForms",
      //   );
      //   const birthOfDateControl = formGroup?.get("birthOfDate");
      //   expect(birthOfDateControl.valid).toBeFalsy();
      // });
      // it("should render translated label for departure date", () => {
      //   const labelElement = fixture.debugElement.query(
      //     By.css("mat-label[for=birthOfDate]"),
      //   );
      //   expect(labelElement.nativeElement.textContent).toBe(
      //     "Date de naissance",
      //   );
      // });
      // it("should open birth of date  datepicker when input is clicked", () => {
      //   const inputElement = fixture.debugElement.query(
      //     By.css("input[formControlName=birthOfDate"),
      //   ).nativeElement;
      //   const datepickerElement = fixture.debugElement.query(
      //     By.css("mat-datepicker[data-testId='birthOfDate']"),
      //   ).componentInstance;
      //   // Spy on the open method of the datepicker
      //   spyOn(datepickerElement, "open").and.callThrough();
      //   // Simulate click event
      //   inputElement.click();
      //   fixture.detectChanges();
      //   // Verify if datepicker's open method is called
      //   expect(datepickerElement.open).toHaveBeenCalled();
      // });
      // it("should validate birth of date control when valid date is entered", () => {
      //   const formGroup = component.subscriptionSteperForms.get(
      //     "insuredInformationForms",
      //   );
      //   const birthOfDateControl = formGroup?.get("birthOfDate");
      //   const validDate = new Date(); // Date object, not a string
      //   birthOfDateControl?.setValue(validDate);
      //   birthOfDateControl?.markAsTouched();
      //   birthOfDateControl?.updateValueAndValidity(); // Re-trigger validation
      //   fixture.detectChanges();
      //   // Check the validity of the control after setting the date
      //   expect(birthOfDateControl?.valid).toBeTruthy();
      //   expect(birthOfDateControl?.errors).toBeNull();
      // });
      // it("should return undefined when departureDate is invalid but not touched or dirty", () => {
      //   const formGroup = component.subscriptionSteperForms.get(
      //     "insuredInformationForms",
      //   );
      //   const birthOfDateControl = formGroup?.get("birthOfDate");
      //   // Set the control as invalid but not touched or dirty
      //   birthOfDateControl?.setValue("");
      //   fixture.detectChanges();
      //   // Expect no error message
      //   expect(component.dateOfBirthErrors).toBeUndefined();
      // });
      // it("should return undefined when departureDate is valid", () => {
      //   const departureDateControl =
      //     component.vayageSubscriptionForms.get("departureDate");
      //   // Set the control as valid
      //   const validDate = component.minDate;
      //   departureDateControl?.setValue(validDate);
      //   departureDateControl?.markAsTouched();
      //   departureDateControl?.markAsDirty();
      //   fixture.detectChanges();
      //   // Expect no error message
      //   expect(component.departureDateErrors).toBeUndefined();
      // });
    });

    describe("should commune control", () => {
      it("should initialize  commune controls and it  as valid if required and not selected", () => {
        const formGroup = component.subscriptionSteperForms.get(
          "insuredInformationForms",
        );
        const titleControl = formGroup?.get("commune");

        const labelElement = fixture.debugElement.query(
          By.css("mat-label[for=commune]"),
        );
        titleControl?.setValue("");

        expect(titleControl).toBeTruthy(); // Form control exists
        expect(titleControl?.valid).toBeFalse(); // Initially invalid due to required validator
        expect(labelElement.nativeElement.textContent).toBe("commune");
        expect(titleControl?.valid).toBeFalse(); // Should be invalid initially
      });

      it(`should get titleErrors return "commune-validation" when title is invalid and touched`, () => {
        const formGroup = component.subscriptionSteperForms.get(
          "insuredInformationForms",
        );
        const titleControl = formGroup?.get("commune");

        titleControl?.markAsTouched();
        titleControl?.markAsDirty();
        titleControl?.setValue("");

        fixture.detectChanges();

        const formField = fixture.nativeElement as HTMLElement;
        const validationElement = formField.querySelector(
          `mat-error[data-testId="commune-validation"]`,
        );
        expect(validationElement?.textContent.trim()).toBe(
          "Veuillez sélectionner la commune",
        );
      });

      it(`should get commune errors return undefined when commune is valid`, () => {
        const input = component.subscriptionSteperForms
          ?.get("insuredInformationForms")
          ?.get("commune");
        // Set the control to be valid
        input?.setValue("01_AB");
        input?.markAsTouched();
        input?.markAsDirty();
        fixture.detectChanges(); // trigger change detection
        const formField = fixture.nativeElement as HTMLElement;
        const validationElement = formField.querySelector(
          `mat-error[data-testId="commune-validation"]`,
        );
        expect(validationElement?.textContent).toBeUndefined();
      });

      // it("should commune select an option and update the form control value", async () => {
      //   const matSelect = await loader.getHarness(MatSelectHarness);
      //   await matSelect.open(); // Opens the dropdown

      //   const options = await matSelect.getOptions();
      //   await options[1].click(); // Select the second option
      //   fixture.detectChanges();
      //   const formGroup = component.subscriptionSteperForms.get(
      //     "insuredInformationForms",
      //   );
      //   const communeControl = formGroup?.get("commune");

      //   expect(communeControl?.value).toBe(component.communeList[1].value);
      //   expect(communeControl?.valid).toBeTrue();
      // });
    });

    describe("should exact location control", () => {
      it("should initialize  exact location controls and it  as valid if required and not selected", () => {
        const fullNameElement = fixture.nativeElement as HTMLElement;
        const label = fullNameElement.querySelector(
          "mat-label[for='exactLocation']",
        );
        const input = fullNameElement.querySelector(
          'input[formControlName="exactLocation"]',
        );

        const formGroup = component.subscriptionSteperForms.get(
          "insuredInformationForms",
        );
        const exactLocationControl = formGroup?.get("exactLocation");

        expect(label).toBeTruthy();
        expect(input).toBeTruthy();
        expect(label?.textContent).toContain("Localisation exacte");
        expect(exactLocationControl?.valid).toBeFalse();
      });

      it(`should get exact location Errors return "error message" when exact location is invalid and touched`, () => {
        const formGroup = component.subscriptionSteperForms.get(
          "insuredInformationForms",
        );
        const titleControl = formGroup?.get("exactLocation");

        titleControl?.markAsTouched();
        titleControl?.markAsDirty();
        titleControl?.setValue("");

        fixture.detectChanges();

        const formField = fixture.nativeElement as HTMLElement;
        const validationElement = formField.querySelector(
          `mat-error[data-testId="exactLocation-validation"]`,
        );
        expect(validationElement?.textContent.trim()).toBe(
          "Veuillez saisir la localité exacte",
        );
      });

      it(`should get exact location Errors return undefined when exact location is valid`, () => {
        const input = component.subscriptionSteperForms
          ?.get("insuredInformationForms")
          ?.get("exactLocation");
        // Set the control to be valid
        input?.setValue("angré");
        input?.markAsTouched();
        input?.markAsDirty();
        fixture.detectChanges(); // trigger change detection
        const formField = fixture.nativeElement as HTMLElement;
        const validationElement = formField.querySelector(
          `mat-error[data-testId="exactLocation-validation"]`,
        );
        expect(validationElement?.textContent).toBeUndefined();
      });
    });

    describe("should part type control", () => {
      it("should initialize  part type controls and it  as valid if required and not selected", () => {
        const formGroup = component.subscriptionSteperForms.get(
          "insuredInformationForms",
        );
        const partTypeControl = formGroup?.get("partType");

        const labelElement = fixture.debugElement.query(
          By.css("mat-label[for=partType]"),
        );
        partTypeControl?.setValue("");

        expect(partTypeControl).toBeTruthy(); // Form control exists
        expect(partTypeControl?.valid).toBeFalse(); // Initially invalid due to required validator
        expect(labelElement.nativeElement.textContent).toBe("part_type");
        expect(partTypeControl?.valid).toBeFalse(); // Should be invalid initially
      });

      it(`should get part type Errors return "commune-validation" when title is invalid and touched`, () => {
        const formGroup = component.subscriptionSteperForms.get(
          "insuredInformationForms",
        );
        const titleControl = formGroup?.get("partType");

        titleControl?.markAsTouched();
        titleControl?.markAsDirty();
        titleControl?.setValue("");

        fixture.detectChanges();

        const formField = fixture.nativeElement as HTMLElement;
        const validationElement = formField.querySelector(
          `mat-error[data-testId="partType-validation"]`,
        );
        expect(validationElement?.textContent.trim()).toBe(
          "Veuillez sélectionner le type de pièce",
        );
      });

      it(`should get part type errors return undefined when part type is valid`, () => {
        const input = component.subscriptionSteperForms
          ?.get("insuredInformationForms")
          ?.get("partType");
        // Set the control to be valid
        input?.setValue("ID001");
        input?.markAsTouched();
        input?.markAsDirty();
        fixture.detectChanges(); // trigger change detection
        const formField = fixture.nativeElement as HTMLElement;
        const validationElement = formField.querySelector(
          `mat-error[data-testId="partType-validation"]`,
        );
        expect(validationElement?.textContent).toBeUndefined();
      });

      // it("should commune select an option and update the form control value", async () => {
      //   const matSelect = await loader.getHarness(MatSelectHarness);
      //   await matSelect.open(); // Opens the dropdown

      //   const options = await matSelect.getOptions();
      //   await options[1].click(); // Select the second option
      //   fixture.detectChanges();
      //   const formGroup = component.subscriptionSteperForms.get(
      //     "insuredInformationForms",
      //   );
      //   const communeControl = formGroup?.get("commune");

      //   expect(communeControl?.value).toBe(component.communeList[1].value);
      //   expect(communeControl?.valid).toBeTrue();
      // });
    });

    describe("should part no control", () => {
      it("should initialize  part no controls and it  as valid if required and not selected", () => {
        const fullNameElement = fixture.nativeElement as HTMLElement;
        const label = fullNameElement.querySelector("mat-label[for='partNo']");
        const input = fullNameElement.querySelector(
          'input[formControlName="partNo"]',
        );

        const formGroup = component.subscriptionSteperForms.get(
          "insuredInformationForms",
        );
        const partNoControl = formGroup?.get("partNo");

        expect(label).toBeTruthy();
        expect(input).toBeTruthy();
        expect(label?.textContent).toContain("Numéro de pièce");
        expect(partNoControl?.valid).toBeFalse();
      });

      it(`should get part no Errors return "error message" when part no is invalid and touched`, () => {
        const formGroup = component.subscriptionSteperForms.get(
          "insuredInformationForms",
        );

        const partNoControl = formGroup?.get("partNo");

        partNoControl?.markAsTouched();
        partNoControl?.markAsDirty();
        partNoControl?.setValue("");

        fixture.detectChanges();

        const formField = fixture.nativeElement as HTMLElement;
        const validationElement = formField.querySelector(
          `mat-error[data-testId="partNo-validation"]`,
        );
        expect(validationElement?.textContent.trim()).toBe(
          "Veuillez saisir numéro de pièce",
        );
      });

      it(`should get part no Errors return undefined when part no is valid`, () => {
        const input = component.subscriptionSteperForms
          ?.get("insuredInformationForms")
          ?.get("partNo");
        // Set the control to be valid
        input?.setValue("00001245");
        input?.markAsTouched();
        input?.markAsDirty();
        fixture.detectChanges(); // trigger change detection
        const formField = fixture.nativeElement as HTMLElement;
        const validationElement = formField.querySelector(
          `mat-error[data-testId="partNo-validation"]`,
        );
        expect(validationElement?.textContent).toBeUndefined();
      });
    });

    describe("should document control", () => {
      it("should initialize  part no controls and it  as valid if required and not selected", () => {
        component.iddocRectofilename = "sample-recto-file.pdf";
        const iddocumentNameRectoElement = fixture.nativeElement as HTMLElement;
        const label = iddocumentNameRectoElement.querySelector(
          "mat-label[for='iddocumentNameRecto']",
        );
        const input = iddocumentNameRectoElement.querySelector(
          'input[name="iddocumentNameRecto"]',
        );

        expect(label).toBeTruthy();
        expect(input).toBeTruthy();
        expect(label?.textContent).toContain("iddocumentNameRecto");
      });

      it("should display readonly filename fields with correct values", () => {
        const iddocumentNameRectoElement = fixture.nativeElement as HTMLElement;

        const label = iddocumentNameRectoElement.querySelector(
          "mat-label[for='iddocumentNameVerso']",
        );
        const input = iddocumentNameRectoElement.querySelector(
          'input[name="iddocumentNameVerso"]',
        );

        expect(label).toBeTruthy();
        expect(input).toBeTruthy();
        expect(label?.textContent).toContain("iddocumentNameVerso");
      });

      it("should call onChange method with correct arguments when a file is selected", () => {
        spyOn(component, "onChange");

        const rectoFileInput = fixture.debugElement.query(
          By.css('input[type="file"]'),
        );
        const file = new File(["sample content"], "sample-recto-file.pdf", {
          type: "application/pdf",
        });

        const event = new Event("change", { bubbles: true });
        Object.defineProperty(event, "target", {
          value: { files: [file] },
          writable: false,
        });

        rectoFileInput.triggerEventHandler("change", event);
        fixture.detectChanges();

        expect(component.onChange).toHaveBeenCalledWith(event, "recto");
      });

      it("should display the upload icon image", () => {
        const images = fixture.debugElement.queryAll(By.css("img"));
        expect(images[0].nativeElement.getAttribute("src")).toBe(
          "assets/images/upload.svg",
        );
        expect(images[1].nativeElement.getAttribute("src")).toBe(
          "assets/images/upload.svg",
        );
      });
    });
  });

  describe("MRH insured forms functions", () => {});
});
