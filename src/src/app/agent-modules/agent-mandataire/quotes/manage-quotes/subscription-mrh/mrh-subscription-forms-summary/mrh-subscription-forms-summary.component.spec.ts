import { ComponentFixture, TestBed } from "@angular/core/testing";

import { MrhSubscriptionFormsSummaryComponent } from "./mrh-subscription-forms-summary.component";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { TranslateModule, TranslateService } from "@ngx-translate/core";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import {
  MatDatepickerInput,
  MatDatepickerModule,
} from "@angular/material/datepicker";
import { MY_DATE_FORMATS, mockMatDatepickerInput } from "&app/@shares/mocks";
import {
  MAT_DATE_FORMATS,
  DateAdapter,
  NativeDateAdapter,
  MAT_DATE_LOCALE,
} from "@angular/material/core";
import { By } from "@angular/platform-browser";
import {
  MatAccordion,
  MatExpansionModule,
  MatExpansionPanel,
} from "@angular/material/expansion";

describe("MrhSubscriptionFormsSummaryComponent", () => {
  let component: MrhSubscriptionFormsSummaryComponent;
  let fixture: ComponentFixture<MrhSubscriptionFormsSummaryComponent>;
  let formBuilder: FormBuilder;
  let translateService: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MrhSubscriptionFormsSummaryComponent],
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
        NoopAnimationsModule,
        MatExpansionModule,
        MatDatepickerModule,
        TranslateModule.forRoot(),
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MrhSubscriptionFormsSummaryComponent);
    component = fixture.componentInstance;

    formBuilder = TestBed.inject(FormBuilder);

    translateService = TestBed.inject(TranslateService);

    translateService.setTranslation("fr", {
      efft_date: "Date d'effet",
      expiration_date: "Date d'expiration",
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
      edt: "Editer",
      agnt_inf: "Informations sur l'agent",
      insurer_info: "Infos Assureur",
    });

    translateService.use("fr");

    component.subscriptionSteperForms = formBuilder.group({
      mrhSubscriptionFormsSummary: formBuilder.group({
        agentcode: [""],
        title: [""],
        fullName: [""],
        phone: [""],
        email: [""],
        birthOfDate: [""],
        commune: [""],
        exactLocation: [""],
        partType: [""],
        partNo: [""],
        rectoPart: [""],
        backPart: [""],
        effectiveDate: ["", Validators.required],
        expirationDate: ["", Validators.required],
        presenceDayWindows: [""],
        haspetsOrNonDomesticAnimals: [""],
        hasGenerator: [""],
        hasAlarmSystemOrSubscriptionsService: [""],
        hasSurveillanceCamera: [""],
        hasSecurityLock: [""],
        homePhotos: [""],
        accptFormControl: ["", Validators.required],
        chkAcceptCorrectInfo: ["", Validators.required],
        sign: ["", Validators.required],
      }),
    });

    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
  describe("should have mrhSubscription forms summary", () => {
    it("should bind the FormGroup to the form element", () => {
      const formElement = fixture.debugElement.query(
        By.css("#mrhSubscriptionFormsSummary"),
      );

      expect(formElement).toBeTruthy();
      expect(
        component.subscriptionSteperForms.get("mrhSubscriptionFormsSummary"),
      ).toBeTruthy();
    });

    describe("should effective date control", () => {
      it("should initialize  effective date controls and it  as valid if required and not selected", () => {
        const formGroup = component.subscriptionSteperForms.get(
          "mrhSubscriptionFormsSummary",
        );
        const effectiveDateControl = formGroup?.get("effectiveDate");

        const labelElement = fixture.debugElement.query(
          By.css("mat-label[for=effectiveDateLabel]"),
        );
        effectiveDateControl?.setValue("");

        expect(effectiveDateControl).toBeTruthy(); // Form control exists
        expect(effectiveDateControl?.valid).toBeFalse(); // Initially invalid due to required validator
        expect(labelElement.nativeElement.textContent.trim()).toBe(
          "Date d'effet",
        );
        expect(effectiveDateControl?.valid).toBeFalse(); // Should be invalid initially
      });

      it("should open effective  date datepicker when input is clicked", () => {
        const inputElement = fixture.debugElement.query(
          By.css("input[formControlName=effectiveDate"),
        ).nativeElement;
        const datepickerElement = fixture.debugElement.query(
          By.css("mat-datepicker[id='effectiveDate']"),
        ).componentInstance;

        const formGroup = component.subscriptionSteperForms.get(
          "mrhSubscriptionFormsSummary",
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

    describe("should expiration date control", () => {
      it("should initialize  expiration date controls and it  as valid if required and not selected", () => {
        const formGroup = component.subscriptionSteperForms.get(
          "mrhSubscriptionFormsSummary",
        );
        const effectiveDateControl = formGroup?.get("expirationDate");

        const labelElement = fixture.debugElement.query(
          By.css("mat-label[for=expirationDate]"),
        );
        effectiveDateControl?.setValue("");

        expect(effectiveDateControl).toBeTruthy(); // Form control exists
        expect(effectiveDateControl?.valid).toBeFalse(); // Initially invalid due to required validator
        expect(labelElement.nativeElement.textContent.trim()).toBe(
          "Date d'expiration",
        );
        expect(effectiveDateControl?.valid).toBeFalse(); // Should be invalid initially
      });

      it("should open expiration date datepicker when input is clicked", () => {
        const inputElement = fixture.debugElement.query(
          By.css("input[formControlName=expirationDate"),
        ).nativeElement;
        const datepickerElement = fixture.debugElement.query(
          By.css("mat-datepicker[id='expirationDate']"),
        ).componentInstance;

        const formGroup = component.subscriptionSteperForms.get(
          "mrhSubscriptionFormsSummary",
        );
        const effectiveDateControl = formGroup?.get("expirationDate");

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

    it("should render the mat-accordion and mat-expansion-panel", () => {
      const accordion = fixture.debugElement.query(By.directive(MatAccordion));
      const panel = fixture.debugElement.query(By.directive(MatExpansionPanel));
      const button = fixture.debugElement.query(
        By.css("button.heading2"),
      ).nativeElement;
      expect(accordion).toBeTruthy();
      expect(panel).toBeTruthy();
      expect(button.textContent).toContain("Editer");
    });

    it("should call handleEdition method on button click", () => {
      spyOn(component, "handleEdition");
      const button = fixture.debugElement.query(
        By.css("button[data-testId='edit-button']"),
      );
      button.triggerEventHandler("click", null);
      expect(component.handleEdition).toHaveBeenCalledWith(0);
    });

    describe("should agent infos accordion", () => {
      it("should display translated texts for title and button", () => {
        const title = fixture.debugElement.query(
          By.css("#agent-infos"),
        ).nativeElement;
        expect(title.textContent).toContain("Informations sur l'agent");
      });

      it("should initialize  agentcode controls and it  as valid if required and not selected", () => {
        const formGroup = component.subscriptionSteperForms.get(
          "mrhSubscriptionFormsSummary",
        );
        const agentcodeControl = formGroup?.get("agentcode");

        const labelElement = fixture.debugElement.query(
          By.css("mat-label[for=agentcode]"),
        );
        agentcodeControl?.setValue("");

        expect(agentcodeControl).toBeTruthy(); // Form control exists
        expect(agentcodeControl?.valid).toBeTrue(); // Initially invalid due to required validator
        expect(labelElement.nativeElement.textContent).toBe("Code agent");
      });
    });

    describe("should insurer infos accordion", () => {
      it("should display translated texts for title and button", () => {
        const title = fixture.debugElement.query(
          By.css("#insurer-info"),
        ).nativeElement;
        expect(title.textContent).toContain("Infos Assureur");
      });

      it("should initialize  fullName controls and it  as valid if required and not selected", () => {
        const formGroup = component.subscriptionSteperForms.get(
          "mrhSubscriptionFormsSummary",
        );
        const agentcodeControl = formGroup?.get("fullName");

        const labelElement = fixture.debugElement.query(
          By.css("mat-label[for=fullName]"),
        );
        agentcodeControl?.setValue("");

        expect(agentcodeControl).toBeTruthy(); // Form control exists
        expect(agentcodeControl?.valid).toBeTrue(); // Initially invalid due to required validator
        expect(labelElement.nativeElement.textContent).toBe("full_name");
      });

      it("should initialize  phone controls and it  as valid if required and not selected", () => {
        const formGroup = component.subscriptionSteperForms.get(
          "mrhSubscriptionFormsSummary",
        );
        const phoneControl = formGroup?.get("phone");

        const labelElement = fixture.debugElement.query(
          By.css("mat-label[for=phone]"),
        );
        phoneControl?.setValue("");

        expect(phoneControl).toBeTruthy(); // Form control exists
        expect(phoneControl?.valid).toBeTrue(); // Initially invalid due to required validator
        expect(labelElement.nativeElement.textContent).toBe("phone_no");
      });
    });
  });
});
