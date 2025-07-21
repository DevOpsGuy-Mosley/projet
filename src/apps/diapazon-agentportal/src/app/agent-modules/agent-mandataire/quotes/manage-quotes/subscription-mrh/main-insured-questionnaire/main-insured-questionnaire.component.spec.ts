import { ComponentFixture, fakeAsync, TestBed } from "@angular/core/testing";

import { MainInsuredQuestionnaireComponent } from "./main-insured-questionnaire.component";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { TranslateModule, TranslateService } from "@ngx-translate/core";

import { MatIconModule } from "@angular/material/icon";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";

import { By } from "@angular/platform-browser";
import { MatSelectModule } from "@angular/material/select";
import { HarnessLoader } from "@angular/cdk/testing";
import { TestbedHarnessEnvironment } from "@angular/cdk/testing/testbed";
import { MatSelectHarness } from "@angular/material/select/testing";
import { MatToolbarModule } from "@angular/material/toolbar";
import { MatListModule } from "@angular/material/list";

describe("MainInsuredQuestionnaireComponent", () => {
  let component: MainInsuredQuestionnaireComponent;
  let fixture: ComponentFixture<MainInsuredQuestionnaireComponent>;
  let formBuilder: FormBuilder;
  let translateService: TranslateService;
  let loader: HarnessLoader;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MainInsuredQuestionnaireComponent],

      imports: [
        ReactiveFormsModule,
        MatFormFieldModule,
        MatInputModule,
        MatIconModule,
        MatSelectModule,
        MatToolbarModule,
        MatListModule,
        NoopAnimationsModule,
        TranslateModule.forRoot(),
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MainInsuredQuestionnaireComponent);
    component = fixture.componentInstance;
    formBuilder = TestBed.inject(FormBuilder);
    translateService = TestBed.inject(TranslateService);
    loader = TestbedHarnessEnvironment.loader(fixture);

    translateService.setTranslation("fr", {
      contbn_date: "Date d'effet",
      form_date_warning: "Veuillez saisir la date valide",
      presence_of_bay_windows: "Présence de baies vitrées?",
      question_warning_message: "Veuillez repondre à cette question",
      presence_pets_or_non_domestic_animals:
        "Présence d'animaux de compagnies ou non domestiques?",
      presence_of_generator: "Présence d'un groupe électrogène?",
      presence_alarm_system_subscription_alarm_service:
        "Présence d'un système d'alarme ou abonnement à un service d'alarme?",
      presence_surveillance_camera: "Présence d'une caméra de surveillance?",
      presence_security_lock: "Présence d'une serrure de sécurité?",
      home_photos: "Photos de l'habitation",
    });

    translateService.use("fr");

    component.subscriptionSteperForms = formBuilder.group({
      mainInsuredQuestionnaireForms: formBuilder.group({
        presenceDayWindows: ["No", Validators.required],
        haspetsOrNonDomesticAnimals: ["No", Validators.required],
        hasGenerator: ["No", Validators.required],
        hasAlarmSystemOrSubscriptionsService: ["No", Validators.required],
        hasSurveillanceCamera: ["No", Validators.required],
        hasSecurityLock: ["No", Validators.required],
        homePhotos: ["", Validators.required],
      }),
    });
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  describe("should subscription mainInsured questionnaire forms", () => {
    it("should bind the FormGroup to the form element", () => {
      const formElement = fixture.debugElement.query(
        By.css(" div[data-testId='mainInsuredQuestionnaireForms']"),
      );
      expect(formElement).toBeTruthy();
      expect(
        component.subscriptionSteperForms.get("mainInsuredQuestionnaireForms"),
      ).toBeTruthy();
    });
    describe("should presence of bay windows control", () => {
      it("should initialize  presence of bay windows controls and it  as valid if required and not selected", () => {
        const formGroup = component.subscriptionSteperForms.get(
          "mainInsuredQuestionnaireForms",
        );
        const presenceDayWindowsControl = formGroup?.get("presenceDayWindows");
        const labelElement = fixture.debugElement.query(
          By.css("mat-label[for=presenceDayWindows]"),
        );
        presenceDayWindowsControl?.setValue("");
        expect(presenceDayWindowsControl).toBeTruthy(); // Form control exists
        expect(presenceDayWindowsControl?.valid).toBeFalse(); // Initially invalid due to required validator
        expect(labelElement.nativeElement.textContent).toBe(
          "Présence de baies vitrées?",
        );
      });

      it(`should get presenceDayWindows errors return "presence day windows-validation" when title is invalid and touched`, () => {
        const formGroup = component.subscriptionSteperForms.get(
          "mainInsuredQuestionnaireForms",
        );
        const presenceDayWindowsControl = formGroup?.get("presenceDayWindows");

        presenceDayWindowsControl?.markAsTouched();
        presenceDayWindowsControl?.markAsDirty();
        presenceDayWindowsControl?.setValue("");

        fixture.detectChanges();

        const formField = fixture.nativeElement as HTMLElement;
        const validationElement = formField.querySelector(
          `mat-error[data-testId="presenceDayWindows-validation"]`,
        );
        expect(validationElement?.textContent.trim()).toBe(
          "Veuillez repondre à cette question",
        );
      });

      it(`should get presenceDayWindows errors return undefined when presenceDayWindows is valid`, () => {
        const input = component.subscriptionSteperForms
          ?.get("mainInsuredQuestionnaireForms")
          ?.get("presenceDayWindows");
        input?.setValue("No");
        input?.markAsTouched();
        input?.markAsDirty();
        fixture.detectChanges(); // trigger change detection
        const formField = fixture.nativeElement as HTMLElement;
        const validationElement = formField.querySelector(
          `mat-error[data-testId="presenceDayWindows-validation"]`,
        );
        expect(validationElement?.textContent).toBeUndefined();
      });

      it("should presence of bay windows select an option and update the form control value", async () => {
        const matSelect = await loader.getHarness(MatSelectHarness);
        await matSelect.open(); // Opens the dropdown
        const options = await matSelect.getOptions();
        await options[1].click(); // Select the second option
        fixture.detectChanges();
        const formGroup = component.subscriptionSteperForms.get(
          "mainInsuredQuestionnaireForms",
        );
        const presenceDayWindowsControl = formGroup?.get("presenceDayWindows");
        expect(presenceDayWindowsControl?.value).toBe("No");
        expect(presenceDayWindowsControl?.valid).toBeTrue();
      });
    });
    describe("should presence pets or non domestic animals control", () => {
      it("should initialize  presence pets or non domestic animals controls and it  as valid if required and not selected", () => {
        const formGroup = component.subscriptionSteperForms.get(
          "mainInsuredQuestionnaireForms",
        );
        const haspetsOrNonDomesticAnimalsControl = formGroup?.get(
          "haspetsOrNonDomesticAnimals",
        );
        const labelElement = fixture.debugElement.query(
          By.css("mat-label[for=haspetsOrNonDomesticAnimals]"),
        );
        haspetsOrNonDomesticAnimalsControl?.setValue("");
        expect(haspetsOrNonDomesticAnimalsControl).toBeTruthy(); // Form control exists
        expect(haspetsOrNonDomesticAnimalsControl?.valid).toBeFalse(); // Initially invalid due to required validator
        expect(labelElement.nativeElement.textContent).toBe(
          "Présence d'animaux de compagnies ou non domestiques?",
        );
      });

      it(`should get presenceDayWindows errors return "presence day windows-validation" when title is invalid and touched`, () => {
        const formGroup = component.subscriptionSteperForms.get(
          "mainInsuredQuestionnaireForms",
        );
        const presenceDayWindowsControl = formGroup?.get(
          "haspetsOrNonDomesticAnimals",
        );

        presenceDayWindowsControl?.markAsTouched();
        presenceDayWindowsControl?.markAsDirty();
        presenceDayWindowsControl?.setValue("");

        fixture.detectChanges();

        const formField = fixture.nativeElement as HTMLElement;
        const validationElement = formField.querySelector(
          `mat-error[data-testId="haspetsOrNonDomesticAnimals-validation"]`,
        );
        expect(validationElement?.textContent.trim()).toBe(
          "Veuillez repondre à cette question",
        );
      });

      it(`should get presenceDayWindows errors return undefined when presenceDayWindows is valid`, () => {
        const input = component.subscriptionSteperForms
          ?.get("mainInsuredQuestionnaireForms")
          ?.get("haspetsOrNonDomesticAnimals");
        // Set the control to be valid
        input?.setValue("No");
        input?.markAsTouched();
        input?.markAsDirty();
        fixture.detectChanges(); // trigger change detection
        const formField = fixture.nativeElement as HTMLElement;
        const validationElement = formField.querySelector(
          `mat-error[data-testId="haspetsOrNonDomesticAnimals-validation"]`,
        );
        expect(validationElement?.textContent).toBeUndefined();
      });

      it("should presence of bay windows select an option and update the form control value", async () => {
        const matSelect = await loader.getHarness(MatSelectHarness);
        await matSelect.open(); // Opens the dropdown
        const options = await matSelect.getOptions();
        await options[1].click(); // Select the second option
        fixture.detectChanges();
        const formGroup = component.subscriptionSteperForms.get(
          "mainInsuredQuestionnaireForms",
        );
        const presenceDayWindowsControl = formGroup?.get(
          "haspetsOrNonDomesticAnimals",
        );
        expect(presenceDayWindowsControl?.value).toBe("No");
        expect(presenceDayWindowsControl?.valid).toBeTrue();
      });
    });
    describe("should presence of generators control", () => {
      it("should initialize  presence of generators controls and it  as valid if required and not selected", () => {
        const formGroup = component.subscriptionSteperForms.get(
          "mainInsuredQuestionnaireForms",
        );
        const presenceDayWindowsControl = formGroup?.get("hasGenerator");
        const labelElement = fixture.debugElement.query(
          By.css("mat-label[for=hasGenerator]"),
        );
        presenceDayWindowsControl?.setValue("");
        expect(presenceDayWindowsControl).toBeTruthy(); // Form control exists
        expect(presenceDayWindowsControl?.valid).toBeFalse(); // Initially invalid due to required validator
        expect(labelElement.nativeElement.textContent).toBe(
          "Présence d'un groupe électrogène?",
        );
      });

      it(`should get presence of generators errors return "presence day windows-validation" when title is invalid and touched`, () => {
        const formGroup = component.subscriptionSteperForms.get(
          "mainInsuredQuestionnaireForms",
        );
        const presenceDayWindowsControl = formGroup?.get("hasGenerator");

        presenceDayWindowsControl?.markAsTouched();
        presenceDayWindowsControl?.markAsDirty();
        presenceDayWindowsControl?.setValue("");

        fixture.detectChanges();

        const formField = fixture.nativeElement as HTMLElement;
        const validationElement = formField.querySelector(
          `mat-error[data-testId="hasGenerator-validation"]`,
        );
        expect(validationElement?.textContent.trim()).toBe(
          "Veuillez repondre à cette question",
        );
      });

      it(`should get presenceDayWindows errors return undefined when presenceDayWindows is valid`, () => {
        const input = component.subscriptionSteperForms
          ?.get("mainInsuredQuestionnaireForms")
          ?.get("hasGenerator");
        // Set the control to be valid
        input?.setValue("No");
        input?.markAsTouched();
        input?.markAsDirty();
        fixture.detectChanges(); // trigger change detection
        const formField = fixture.nativeElement as HTMLElement;
        const validationElement = formField.querySelector(
          `mat-error[data-testId="hasGenerator-validation"]`,
        );
        expect(validationElement?.textContent).toBeUndefined();
      });
      it("should presence of bay windows select an option and update the form control value", async () => {
        const matSelect = await loader.getHarness(MatSelectHarness);
        await matSelect.open(); // Opens the dropdown
        const options = await matSelect.getOptions();
        await options[1].click(); // Select the second option
        fixture.detectChanges();
        const formGroup = component.subscriptionSteperForms.get(
          "mainInsuredQuestionnaireForms",
        );
        const titleControl = formGroup?.get("hasGenerator");
        expect(titleControl?.value).toBe("No");
        expect(titleControl?.valid).toBeTrue();
      });
    });

    describe("should presence alarm system subscription alarm service control", () => {
      it("should initialize presence alarm system subscription alarm service controls and it  as valid if required and not selected", () => {
        const formGroup = component.subscriptionSteperForms.get(
          "mainInsuredQuestionnaireForms",
        );
        const presenceDayWindowsControl = formGroup?.get(
          "hasAlarmSystemOrSubscriptionsService",
        );
        const labelElement = fixture.debugElement.query(
          By.css("mat-label[for=hasAlarmSystemOrSubscriptionsService]"),
        );
        presenceDayWindowsControl?.setValue("");
        expect(presenceDayWindowsControl).toBeTruthy(); // Form control exists
        expect(presenceDayWindowsControl?.valid).toBeFalse(); // Initially invalid due to required validator
        expect(labelElement.nativeElement.textContent).toBe(
          "Présence d'un système d'alarme ou abonnement à un service d'alarme?",
        );
      });

      it(`should get presence of has Alarm System Or Subscriptions Service errors return "has Alarm System Or Subscriptions Service validation" when hasAlarmSystemOrSubscriptionsService is invalid and touched`, () => {
        const formGroup = component.subscriptionSteperForms.get(
          "mainInsuredQuestionnaireForms",
        );
        const presenceDayWindowsControl = formGroup?.get(
          "hasAlarmSystemOrSubscriptionsService",
        );

        presenceDayWindowsControl?.markAsTouched();
        presenceDayWindowsControl?.markAsDirty();
        presenceDayWindowsControl?.setValue("");

        fixture.detectChanges();

        const formField = fixture.nativeElement as HTMLElement;
        const validationElement = formField.querySelector(
          `mat-error[data-testId="hasAlarmSystemOrSubscriptionsService-validation"]`,
        );
        expect(validationElement?.textContent.trim()).toBe(
          "Veuillez repondre à cette question",
        );
      });

      it(`should get has Alarm System Or Subscriptions Service errors return undefined when has Alarm System Or Subscriptions Service is valid`, () => {
        const input = component.subscriptionSteperForms
          ?.get("mainInsuredQuestionnaireForms")
          ?.get("hasAlarmSystemOrSubscriptionsService");
        // Set the control to be valid
        input?.setValue("No");
        input?.markAsTouched();
        input?.markAsDirty();
        fixture.detectChanges(); // trigger change detection
        const formField = fixture.nativeElement as HTMLElement;
        const validationElement = formField.querySelector(
          `mat-error[data-testId="hasAlarmSystemOrSubscriptionsService-validation"]`,
        );
        expect(validationElement?.textContent).toBeUndefined();
      });

      it("should presence alarm system subscription alarm service select an option and update the form control value", async () => {
        const matSelect = await loader.getHarness(MatSelectHarness);
        await matSelect.open(); // Opens the dropdown
        const options = await matSelect.getOptions();
        await options[1].click(); // Select the second option
        fixture.detectChanges();
        const formGroup = component.subscriptionSteperForms.get(
          "mainInsuredQuestionnaireForms",
        );
        const titleControl = formGroup?.get(
          "hasAlarmSystemOrSubscriptionsService",
        );
        expect(titleControl?.value).toBe("No");
        expect(titleControl?.valid).toBeTrue();
      });
    });

    describe("should presence surveillance camera control", () => {
      it("should initialize presence alarm system subscription alarm service controls and it  as valid if required and not selected", () => {
        const formGroup = component.subscriptionSteperForms.get(
          "mainInsuredQuestionnaireForms",
        );
        const presenceDayWindowsControl = formGroup?.get(
          "hasSurveillanceCamera",
        );
        const labelElement = fixture.debugElement.query(
          By.css("mat-label[for=hasSurveillanceCamera]"),
        );
        presenceDayWindowsControl?.setValue("");
        expect(presenceDayWindowsControl).toBeTruthy(); // Form control exists
        expect(presenceDayWindowsControl?.valid).toBeFalse(); // Initially invalid due to required validator
        expect(labelElement.nativeElement.textContent).toBe(
          "Présence d'une caméra de surveillance?",
        );
        expect(presenceDayWindowsControl?.valid).toBeFalse(); // Should be invalid initially
      });

      it(`should get has Surveillance Camera errors return "has Alarm System Or Subscriptions Service validation" when hasAlarmSystemOrSubscriptionsService is invalid and touched`, () => {
        const formGroup = component.subscriptionSteperForms.get(
          "mainInsuredQuestionnaireForms",
        );
        const presenceDayWindowsControl = formGroup?.get(
          "hasSurveillanceCamera",
        );

        presenceDayWindowsControl?.markAsTouched();
        presenceDayWindowsControl?.markAsDirty();
        presenceDayWindowsControl?.setValue("");

        fixture.detectChanges();

        const formField = fixture.nativeElement as HTMLElement;
        const validationElement = formField.querySelector(
          `mat-error[data-testId="hasSurveillanceCamera-validation"]`,
        );
        expect(validationElement?.textContent.trim()).toBe(
          "Veuillez repondre à cette question",
        );
      });

      it(`should get has Alarm System Or Subscriptions Service errors return undefined when has Alarm System Or Subscriptions Service is valid`, () => {
        const input = component.subscriptionSteperForms
          ?.get("mainInsuredQuestionnaireForms")
          ?.get("hasSurveillanceCamera");
        // Set the control to be valid
        input?.setValue("No");
        input?.markAsTouched();
        input?.markAsDirty();
        fixture.detectChanges(); // trigger change detection
        const formField = fixture.nativeElement as HTMLElement;
        const validationElement = formField.querySelector(
          `mat-error[data-testId="hasSurveillanceCamera-validation"]`,
        );
        expect(validationElement?.textContent).toBeUndefined();
      });

      it("should presence surveillance camera select an option and update the form control value", async () => {
        const matSelect = await loader.getHarness(MatSelectHarness);
        await matSelect.open(); // Opens the dropdown
        const options = await matSelect.getOptions();
        await options[1].click(); // Select the second option
        fixture.detectChanges();
        const formGroup = component.subscriptionSteperForms.get(
          "mainInsuredQuestionnaireForms",
        );
        const titleControl = formGroup?.get("hasSurveillanceCamera");
        expect(titleControl?.value).toBe("No");
        expect(titleControl?.valid).toBeTrue();
      });
    });
    describe("should presence security lock control", () => {
      it("should initialize presence security lock controls and it  as valid if required and not selected", () => {
        const formGroup = component.subscriptionSteperForms.get(
          "mainInsuredQuestionnaireForms",
        );
        const presenceDayWindowsControl = formGroup?.get("hasSecurityLock");
        const labelElement = fixture.debugElement.query(
          By.css("mat-label[for=hasSecurityLock]"),
        );
        presenceDayWindowsControl?.setValue("");
        expect(presenceDayWindowsControl).toBeTruthy(); // Form control exists
        expect(presenceDayWindowsControl?.valid).toBeFalse(); // Initially invalid due to required validator
        expect(labelElement.nativeElement.textContent).toBe(
          "Présence d'une serrure de sécurité?",
        );
        expect(presenceDayWindowsControl?.valid).toBeFalse(); // Should be invalid initially
      });

      it(`should get has Surveillance Camera errors return "has Alarm System Or Subscriptions Service validation" when hasAlarmSystemOrSubscriptionsService is invalid and touched`, () => {
        const formGroup = component.subscriptionSteperForms.get(
          "mainInsuredQuestionnaireForms",
        );
        const presenceDayWindowsControl = formGroup?.get("hasSecurityLock");

        presenceDayWindowsControl?.markAsTouched();
        presenceDayWindowsControl?.markAsDirty();
        presenceDayWindowsControl?.setValue("");

        fixture.detectChanges();

        const formField = fixture.nativeElement as HTMLElement;
        const validationElement = formField.querySelector(
          `mat-error[data-testId="hasSecurityLock-validation"]`,
        );
        expect(validationElement?.textContent.trim()).toBe(
          "Veuillez repondre à cette question",
        );
      });

      it(`should get has Alarm System Or Subscriptions Service errors return undefined when has Alarm System Or Subscriptions Service is valid`, () => {
        const input = component.subscriptionSteperForms
          ?.get("mainInsuredQuestionnaireForms")
          ?.get("hasSecurityLock");
        // Set the control to be valid
        input?.setValue("No");
        input?.markAsTouched();
        input?.markAsDirty();
        fixture.detectChanges(); // trigger change detection
        const formField = fixture.nativeElement as HTMLElement;
        const validationElement = formField.querySelector(
          `mat-error[data-testId="hasSecurityLock-validation"]`,
        );
        expect(validationElement?.textContent).toBeUndefined();
      });
      it("should presence security lock select an option and update the form control value", async () => {
        const matSelect = await loader.getHarness(MatSelectHarness);
        await matSelect.open(); // Opens the dropdown
        const options = await matSelect.getOptions();
        await options[1].click(); // Select the second option
        fixture.detectChanges();
        const formGroup = component.subscriptionSteperForms.get(
          "mainInsuredQuestionnaireForms",
        );
        const titleControl = formGroup?.get("hasSecurityLock");
        expect(titleControl?.value).toBe("No");
        expect(titleControl?.valid).toBeTrue();
      });
    });
    describe("should document control", () => {
      it("should add valid files to uploadedFiles array and form control", fakeAsync(() => {
        spyOn(component, "onChange");
        const fileInput = fixture.debugElement.query(
          By.css("#fileControlInput"),
        ).nativeElement;

        // Create a mock event with a file
        const file = new File(["dummy content"], "test.jpg", {
          type: "image/jpeg",
        });

        // Use Object.defineProperty to set the 'files' property on the event
        const event = new Event("change");
        Object.defineProperty(event, "target", {
          value: { files: [file] },
          writable: false,
        });

        // Dispatch the event
        fileInput.dispatchEvent(event);
        fixture.detectChanges();

        // Check if signuploadChange was called with the correct event
        expect(component.onChange).toHaveBeenCalledWith(event);
      }));

      it("should initialize  upload photos controls and it  as valid if required and not selected", () => {
        component.labelSelectPhoto = "sample-recto-file.pdf";
        const iddocumentNameRectoElement = fixture.nativeElement as HTMLElement;
        const label = iddocumentNameRectoElement.querySelector(
          "mat-label[for='uploadPhotos']",
        );
        const input = iddocumentNameRectoElement.querySelector(
          'input[name="uploadPhotos"]',
        );
        expect(label).toBeTruthy();
        expect(input).toBeTruthy();
        expect(label?.textContent).toContain("Photos de l'habitation");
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
        expect(component.onChange).toHaveBeenCalledWith(event);
      });
      it("should display the upload icon image", () => {
        const images = fixture.debugElement.queryAll(By.css("img"));
        expect(images[0].nativeElement.getAttribute("src")).toBe(
          "assets/images/upload.svg",
        );
      });
    });
  });

  it('should disable "Next" button when form is invalid', () => {
    // Set the form control to an invalid state
    component.subscriptionSteperForms
      .get("mainInsuredQuestionnaireForms")
      ?.setErrors({ invalid: true });
    fixture.detectChanges();

    const nextButton = fixture.debugElement.query(
      By.css("#btn-next"),
    ).nativeElement;
    expect(nextButton.disabled).toBeTrue();
  });
});
