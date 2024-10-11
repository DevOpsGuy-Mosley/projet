import { ComponentFixture, TestBed } from "@angular/core/testing";

import { MainInsuredQuestionnaireComponent } from "./main-insured-questionnaire.component";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { TranslateModule, TranslateService } from "@ngx-translate/core";
import {
  MatDatepickerInput,
  MatDatepickerModule,
} from "@angular/material/datepicker";
import { MatIconModule } from "@angular/material/icon";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import {
  DateAdapter,
  MAT_DATE_FORMATS,
  MAT_DATE_LOCALE,
  MatNativeDateModule,
  NativeDateAdapter,
} from "@angular/material/core";
import { mockMatDatepickerInput, MY_DATE_FORMATS } from "&app/@shares/mocks";
import { By } from "@angular/platform-browser";
import { MatSelectModule } from "@angular/material/select";
import { HarnessLoader } from "@angular/cdk/testing";
import { TestbedHarnessEnvironment } from "@angular/cdk/testing/testbed";
import { MatSelectHarness } from "@angular/material/select/testing";
import { MatToolbarModule } from "@angular/material/toolbar";

describe("MainInsuredQuestionnaireComponent", () => {
  let component: MainInsuredQuestionnaireComponent;
  let fixture: ComponentFixture<MainInsuredQuestionnaireComponent>;
  let formBuilder: FormBuilder;
  let translateService: TranslateService;
  let loader: HarnessLoader;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MainInsuredQuestionnaireComponent],
      providers: [
        { provide: MAT_DATE_FORMATS, useValue: MY_DATE_FORMATS },
        { provide: DateAdapter, useClass: NativeDateAdapter },
        { provide: MAT_DATE_LOCALE, useValue: "en-GB" },
        { provide: MatDatepickerInput, useValue: mockMatDatepickerInput },
      ],
      imports: [
        ReactiveFormsModule,
        MatFormFieldModule,
        MatInputModule,
        MatIconModule,
        MatDatepickerModule,
        MatNativeDateModule,
        MatSelectModule,
        MatToolbarModule,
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
        effectiveDate: ["", Validators.required],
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
        By.css("#mainInsuredQuestionnaireForms"),
      );

      expect(formElement).toBeTruthy();
      expect(
        component.subscriptionSteperForms.get("mainInsuredQuestionnaireForms"),
      ).toBeTruthy();
    });

    describe("should effective date control", () => {
      it("should initialize  effective date controls and it  as valid if required and not selected", () => {
        const formGroup = component.subscriptionSteperForms.get(
          "mainInsuredQuestionnaireForms",
        );
        const titleControl = formGroup?.get("effectiveDate");

        const labelElement = fixture.debugElement.query(
          By.css("mat-label[for=effectiveDateLabel]"),
        );
        titleControl?.setValue("");

        expect(titleControl).toBeTruthy(); // Form control exists
        expect(titleControl?.valid).toBeFalse(); // Initially invalid due to required validator
        expect(labelElement.nativeElement.textContent.trim()).toBe(
          "Date d'effet",
        );
        expect(titleControl?.valid).toBeFalse(); // Should be invalid initially
      });

      it("should open effective  date datepicker when input is clicked", () => {
        const inputElement = fixture.debugElement.query(
          By.css("input[formControlName=effectiveDate"),
        ).nativeElement;
        const datepickerElement = fixture.debugElement.query(
          By.css("mat-datepicker[id='effectiveDate']"),
        ).componentInstance;

        const formGroup = component.subscriptionSteperForms.get(
          "insuredInformationForms",
        );
        const effectiveDateControl = formGroup?.get("effectiveDate");

        // Spy on the open method of the datepicker
        spyOn(datepickerElement, "open").and.callThrough();

        // Simulate click event
        inputElement.click();
        effectiveDateControl?.setValue("");
        effectiveDateControl?.markAsTouched();
        effectiveDateControl?.markAsDirty();
        fixture.detectChanges();

        // Verify if datepicker's open method is called
        expect(datepickerElement.open).toHaveBeenCalled();
      });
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
        expect(presenceDayWindowsControl?.valid).toBeFalse(); // Should be invalid initially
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
        const titleControl = formGroup?.get("presenceDayWindows");

        expect(titleControl?.value).toBe("No");
        expect(titleControl?.valid).toBeTrue();
      });
    });

    describe("should presence pets or non domestic animals control", () => {
      it("should initialize  presence pets or non domestic animals controls and it  as valid if required and not selected", () => {
        const formGroup = component.subscriptionSteperForms.get(
          "mainInsuredQuestionnaireForms",
        );
        const presenceDayWindowsControl = formGroup?.get(
          "haspetsOrNonDomesticAnimals",
        );

        const labelElement = fixture.debugElement.query(
          By.css("mat-label[for=haspetsOrNonDomesticAnimals]"),
        );
        presenceDayWindowsControl?.setValue("");

        expect(presenceDayWindowsControl).toBeTruthy(); // Form control exists
        expect(presenceDayWindowsControl?.valid).toBeFalse(); // Initially invalid due to required validator
        expect(labelElement.nativeElement.textContent).toBe(
          "Présence d'animaux de compagnies ou non domestiques?",
        );
        expect(presenceDayWindowsControl?.valid).toBeFalse(); // Should be invalid initially
      });

      it("should presence pets or non domestic animals select an option and update the form control value", async () => {
        const matSelect = await loader.getHarness(MatSelectHarness);
        await matSelect.open(); // Opens the dropdown

        const options = await matSelect.getOptions();
        await options[1].click(); // Select the second option
        fixture.detectChanges();
        const formGroup = component.subscriptionSteperForms.get(
          "mainInsuredQuestionnaireForms",
        );
        const titleControl = formGroup?.get("haspetsOrNonDomesticAnimals");

        expect(titleControl?.value).toBe("No");
        expect(titleControl?.valid).toBeTrue();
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
        expect(presenceDayWindowsControl?.valid).toBeFalse(); // Should be invalid initially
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
        expect(presenceDayWindowsControl?.valid).toBeFalse(); // Should be invalid initially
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
});
