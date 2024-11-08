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
import { MatRadioModule } from "@angular/material/radio";
import { AngularSignaturePadModule } from "@almothafar/angular-signature-pad";
import { MatToolbarModule } from "@angular/material/toolbar";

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
        AngularSignaturePadModule,
        MatToolbarModule,
        MatRadioModule,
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
      sign_here: "Signez ici",
      upload_sign: "Téléchargez la signature",
      clear: "Reprendre",
      upload_sgn: "Télécharger le signe",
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
        sign: ["", Validators.required],
      }),
    });

    component.signed = true; // or false based on your test
    component.upload = true;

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

    it("should emit EditEvent with the correct value when handleEdition is called", () => {
      // Spy on the EditEvent emitter
      spyOn(component.EditEvent, "emit");

      // Call handleEdition with a test value
      const testValue = 1;
      component.handleEdition(testValue);

      // Check if EditEvent.emit was called with the correct value
      expect(component.EditEvent.emit).toHaveBeenCalledWith(testValue);
    });

    it('should initialize signselection with "1"', () => {
      expect(component.signselection).toBe("1");
    });

    it("should update signselection when onChange is called", () => {
      const newValue = { value: "2" };
      component.onChange(newValue);
      expect(component.signselection).toBe(newValue.value);
    });
  });

  it("should display translated labels for radio buttons", () => {
    const radioButtons = fixture.debugElement.queryAll(By.css(".radio-option"));
    expect(radioButtons[0].nativeElement.textContent.trim()).toBe("Signez ici");
    expect(radioButtons[1].nativeElement.textContent.trim()).toBe(
      "Téléchargez la signature",
    );
  });

  it("should have the first radio button checked by default", () => {
    const radioButton = fixture.debugElement.query(
      By.css('mat-radio-button[value="1"] input'),
    );
    expect(radioButton.nativeElement.checked).toBeTrue();
  });

  it('should render signature container only if signselection is "1"', () => {
    component.signselection = "1";

    fixture.detectChanges();

    const signatureContainer = fixture.debugElement.query(
      By.css("#signature-container"),
    );

    const signaturePadElement = fixture.debugElement.query(
      By.css("signature-pad"),
    );
    spyOn(component, "signPadDraw");
    spyOn(component, "drawComplete");
    const signaturePad = fixture.debugElement.query(By.css("signature-pad"));

    signaturePad.triggerEventHandler("drawStart", null);
    signaturePad.triggerEventHandler("drawEnd", null);
    expect(component.drawComplete).toHaveBeenCalled();

    expect(component.signPadDraw).toHaveBeenCalled();

    expect(signatureContainer).toBeTruthy();
    expect(signaturePadElement).toBeTruthy();

    component.signselection = "0";

    fixture.detectChanges();
    const signatureNotContainer = fixture.debugElement.query(
      By.css("#signature-container"),
    );
    expect(signatureNotContainer).toBeFalsy();
  });

  it("should call signPadDraw and set sign to true", () => {
    component.signPadDraw();
    expect(component.signed).toBeTrue();
  });

  it("should call drawComplete and set signValue and isAccepted", () => {
    spyOn(component.signaturePad, "toDataURL").and.returnValue(
      "data:image/png;base64,someFakeImageData",
    );
    component.drawComplete();

    expect(component.signValue).toBe("data:image/png;base64,someFakeImageData");
    expect(component.isAccepted).toBeFalse();
  });

  it("should call btnClearSign and clear the signature pad", () => {
    spyOn(component.signaturePad, "clear").and.callThrough();
    component.btnClearSign();

    expect(component.signed).toBeFalse();
    expect(component.isAccepted).toBeFalse();
    expect(component.signaturePad.clear).toHaveBeenCalled();
  });

  it("should render clear button", () => {
    const clearButton = fixture.debugElement.query(By.css("#btn-clear"));
    // const clearButton = fixture.debugElement.query(By.css('#btn-clear')).nativeElement;
    expect(clearButton.nativeElement.textContent.trim()).toBe("Reprendre");
    expect(clearButton).toBeTruthy();
  });

  it("should call btnClearSign when the clear button is clicked", () => {
    spyOn(component, "btnClearSign");

    const clearButton = fixture.debugElement.query(By.css("#btn-clear"));
    clearButton.triggerEventHandler("click", null);

    expect(component.btnClearSign).toHaveBeenCalled();
  });

  it('should display the upload section only if signselection is "2"', () => {
    component.signselection = "2";
    fixture.detectChanges();
    const uploadDiv = fixture.debugElement.query(By.css("#uploadContainer"));
    expect(uploadDiv).toBeTruthy();

    component.signselection = "1";
    fixture.detectChanges();
    expect(fixture.debugElement.query(By.css("#uploadContainer"))).toBeFalsy();
  });

  it("should display translated text for the mat-label", () => {
    component.signselection = "2";
    fixture.detectChanges();

    const matLabel = fixture.debugElement.query(
      By.css("mat-label[for='uploadSgn']"),
    ).nativeElement;
    expect(matLabel.textContent.trim()).toBe("Télécharger le signe");
  });

  it("should call signuploadChange when file input changes", () => {
    component.signselection = "2";
    fixture.detectChanges();

    spyOn(component, "signuploadChange");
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
    expect(component.signuploadChange).toHaveBeenCalledWith(event);
  });

  it("should call uploadFile and update idfile, signfilename, and upload", () => {
    // Create a mock event
    const file = new File(["sample"], "sample.jpg", { type: "image/jpeg" });
    const mockEvent = { target: { files: [file] } } as unknown as Event;

    // Call signuploadChange with the mock event
    component.signuploadChange(mockEvent);

    // Assertions
    expect(component.idfile).toEqual({
      name: "sample.jpg",
      content: "",
      doctype: 4,
    });
    expect(component.signfilename).toBe("sample.jpg");
    expect(component.upload).toBeTrue();
  });

  it("should disable the Next button if form is invalid", () => {
    component.subscriptionSteperForms
      .get("mrhSubscriptionFormsSummary")
      ?.setErrors({ required: true });
    fixture.detectChanges();

    const nextButton = fixture.debugElement.query(
      By.css("#btn-next"),
    ).nativeElement;
    expect(nextButton.disabled).toBeTrue();
  });

  it('should display the "Previous" button and be enabled', () => {
    const prevButton = fixture.debugElement.query(
      By.css("button[matStepperPrevious]"),
    );
    expect(prevButton).toBeTruthy(); // Button exists
    expect(prevButton.nativeElement.disabled).toBeFalse(); // Button is enabled
  });
});
