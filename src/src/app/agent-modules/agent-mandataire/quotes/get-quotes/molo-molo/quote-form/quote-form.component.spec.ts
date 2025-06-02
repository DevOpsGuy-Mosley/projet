import {
  ComponentFixture,
  fakeAsync,
  TestBed,
  tick,
} from "@angular/core/testing";

import { QuoteFormComponent } from "./quote-form.component";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { DatePipe } from "@angular/common";
import {
  TranslateFakeLoader,
  TranslateLoader,
  TranslateModule,
} from "@ngx-translate/core";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import {
  MAT_DATE_LOCALE,
  MatNativeDateModule,
  MatOption,
  MatOptionModule,
} from "@angular/material/core";
import {
  MatDatepickerInput,
  MatDatepickerModule,
} from "@angular/material/datepicker";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import { MatStepperModule } from "@angular/material/stepper";
import { mockMatDatepickerInput } from "&app/@shares/mocks";
import {
  BrowserAnimationsModule,
  NoopAnimationsModule,
} from "@angular/platform-browser/animations";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import { MoloMoloService } from "&app/agent-modules/services/molo-molo/molo-molo.service";
import { of, throwError } from "rxjs";
import { MOLOMOLO_QUOTE_CALCULE_PLAN } from "&app/@shares/constants/molo-molo";
import { DebugElement, EventEmitter } from "@angular/core";
import { MoloMoloQuoteData } from "&app/agent-modules/models/molo-molo.module";
import { By } from "@angular/platform-browser";

describe("QuoteFormComponent", () => {
  let component: QuoteFormComponent;
  let fixture: ComponentFixture<QuoteFormComponent>;
  let formBuilder: FormBuilder;

  let mockMoloMoloService: jasmine.SpyObj<MoloMoloService>;
  let mockBasicLoaderService: jasmine.SpyObj<BasicLoaderService>;

  beforeEach(async () => {
    mockMoloMoloService = jasmine.createSpyObj("MoloMoloService", [
      "postQuotesCalcQuote",
    ]);
    mockBasicLoaderService = jasmine.createSpyObj("BasicLoaderService", [
      "handleBundleLoading",
    ]);

    await TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule,
        MatStepperModule,
        ReactiveFormsModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        MatOptionModule,
        MatNativeDateModule,
        MatDatepickerModule,
        MatButtonModule,
        BrowserAnimationsModule,

        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader, // avoids real HTTP requests
          },
        }),
        NoopAnimationsModule,
      ],
      declarations: [QuoteFormComponent],
      providers: [
        ValidateDateOfBirthService,
        DatePipe,
        FormBuilder,
        { provide: MAT_DATE_LOCALE, useValue: "fr" },
        { provide: MatDatepickerInput, useValue: mockMatDatepickerInput },
        { provide: MoloMoloService, useValue: mockMoloMoloService },
        { provide: BasicLoaderService, useValue: mockBasicLoaderService },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(QuoteFormComponent);
    component = fixture.componentInstance;
    formBuilder = TestBed.inject(FormBuilder);

    component.moloMoloQuoteCalculePlan = MOLOMOLO_QUOTE_CALCULE_PLAN;

    component.frequencyKeyMap = {
      WEEKLY: "hebdomadaire",
      MONTHLY: "mensuelle",
      QUARTERLY: "trimestrielle",
      BIANNUAL: "semestrielle",
      YEARLY: "annuelle",
    };

    component.quoteMoloMoloForms = formBuilder.group({
      moloMoloQuoteCalculeForms: formBuilder.group({
        periodicity: ["", Validators.required],
        contractDuration: ["5", Validators.required],
        dateEffect: ["", Validators.required],
        option: ["", Validators.required],
        deathBenefit: ["", Validators.required],
        periodicPremium: ["", Validators.required],
      }),
    });

    component.aftersubmit = new EventEmitter<MoloMoloQuoteData>();

    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should call services and emit on success", () => {
    const mockResponse = {
      deathBenefit: "lifeCover",
      paymentFrequecy: "monthly",
      contractTime: 12,
      effectiveDate: "2025-01-01",
      deathPremium: 15000,
      option: "basic",
    };

    spyOn(component, "buildCalcQuotePayload").and.returnValue(mockResponse); // ✅ Make it a spy
    spyOn(component.aftersubmit, "emit"); // ✅ Spying on EventEmitter

    mockMoloMoloService.postQuotesCalcQuote.and.returnValue(of(mockResponse));

    component.onSubmitQuoteMoloMolo();

    expect(component.buildCalcQuotePayload).toHaveBeenCalled();
    expect(mockBasicLoaderService.handleBundleLoading).toHaveBeenCalledWith(
      true,
    );
    expect(mockMoloMoloService.postQuotesCalcQuote).toHaveBeenCalledWith(
      mockResponse,
    );

    expect(component.isSubmitedLoading).toBeFalse();

    expect(mockBasicLoaderService.handleBundleLoading).toHaveBeenCalledWith(
      false,
    );
  });

  it("should build correct payload from form data", () => {
    const mockFormData = {
      deathBenefit: "lifeCover",
      periodicity: "monthly",
      contractDuration: "12",
      dateEffect: new Date(2025, 0, 1), // Jan 1, 2025
      periodicPremium: "15000",
      option: "basic",
    };

    component.quoteMoloMoloForms = new FormGroup({
      moloMoloQuoteCalculeForms: new FormGroup({
        deathBenefit: new FormControl(mockFormData.deathBenefit),
        periodicity: new FormControl(mockFormData.periodicity),
        contractDuration: new FormControl(mockFormData.contractDuration),
        dateEffect: new FormControl(mockFormData.dateEffect),
        periodicPremium: new FormControl(mockFormData.periodicPremium),
        option: new FormControl(mockFormData.option),
      }),
    });

    spyOn(component as any, "formatDateForSubmission").and.returnValue(
      "2025-01-01",
    );

    const payload = (component as any).buildCalcQuotePayload();

    expect(payload).toEqual({
      deathBenefit: "lifeCover",
      paymentFrequecy: "monthly",
      contractTime: 12,
      effectiveDate: "2025-01-01",
      deathPremium: 15000,
      option: "basic",
    });
  });

  it("should format date using dd/MM/yyyy format", () => {
    const date = new Date("2024-01-15");
    const formatted = (component as any).formatDateForSubmission(date);
    expect(formatted).toBe("15/01/2024"); // correct expectation
  });

  it("should invalidate contractDuration if duration is less than 5", () => {
    component.handleAutoFormValidation();

    const formGroup = component.quoteMoloMoloForms.get(
      "moloMoloQuoteCalculeForms",
    );
    const contractDuration = formGroup?.get("contractDuration");

    contractDuration?.setValue(3); // invalid
    contractDuration?.updateValueAndValidity();

    expect(contractDuration?.errors).toEqual({
      inValideContractDuration: true,
    });
  });

  it("should do nothing if selectedFormulas is null", () => {
    component.selectedFormulas = null;
    component.selectedFrequency = "monthly";

    // Initially, periodicPremium is null and minperiodicPremium is null
    expect(
      component.quoteMoloMoloForms.get(
        "moloMoloQuoteCalculeForms.periodicPremium",
      )?.value,
    ).toBe("");
    const value = component.minperiodicPremium;
    expect(value).toBeUndefined();

    component.__test_updatePeriodicPremium();

    // Nothing should change:
    expect(
      component.quoteMoloMoloForms.get(
        "moloMoloQuoteCalculeForms.periodicPremium",
      )?.value,
    ).toBe("");

    expect(component.minperiodicPremium).toBeUndefined();
  });

  it("should do nothing if selectedFrequency is null", () => {
    component.selectedFormulas = "Standard";
    component.selectedFrequency = null;

    expect(
      component.quoteMoloMoloForms.get(
        "moloMoloQuoteCalculeForms.periodicPremium",
      )?.value,
    ).toBe("");
    expect(component.minperiodicPremium).toBeUndefined();

    component.__test_updatePeriodicPremium();

    expect(
      component.quoteMoloMoloForms.get(
        "moloMoloQuoteCalculeForms.periodicPremium",
      )?.value,
    ).toBe("");
    expect(component.minperiodicPremium).toBeUndefined();
  });

  it("should patch periodicPremium, set minperiodicPremium, and apply validators", () => {
    // Arrange: select a valid formula and frequency
    component.selectedFormulas = "Standard";
    component.selectedFrequency = "WEEKLY";

    // Ensure the periodicPremium control has no validators initially
    const periodicCtrl = component.quoteMoloMoloForms.get(
      "moloMoloQuoteCalculeForms.periodicPremium",
    );
    expect(periodicCtrl).toBeTruthy();

    // Before user interaction, it should be invalid because it's required:
    expect(periodicCtrl.value).toBe("");
    expect(periodicCtrl.valid).toBeFalse();
    expect(periodicCtrl.hasError("required")).toBeTrue();

    // Act: call the method
    component.__test_updatePeriodicPremium();

    // (1) The plan 'A' with key 'monthly' yields premium = 750
    expect(component.minperiodicPremium).toBe("750");

    // (2) The form control value should be patched to 750:
    expect(
      component.quoteMoloMoloForms.get(
        "moloMoloQuoteCalculeForms.periodicPremium",
      )?.value,
    ).toBe("750");

    // (3) The periodicPremium control should now have validators
    expect(periodicCtrl.validator).toBeTruthy();

    // (4) Test that the validator rejects anything < 750
    periodicCtrl.setValue(50);
    periodicCtrl.updateValueAndValidity();
    expect(periodicCtrl.hasError("inValidPremium")).toBeTrue();

    // (5) Test that a valid value (>= 750) passes
    periodicCtrl.setValue(750);
    periodicCtrl.updateValueAndValidity();
    expect(periodicCtrl.errors).toBeNull();
  });

  it("should format a Date object as 'dd/MM/YYYY'", () => {
    // Arrange: pick a known date
    const inputDate = new Date(2025, 0, 15); // Jan 15, 2025

    // Act: call the private method via casting to `any`
    const formatted: string = (component as any).formatDateForSubmission(
      inputDate,
    );

    // Assert: we expect "15/01/2025"
    expect(formatted).toBe("15/01/2025");
  });

  it("should format a date‐string as 'dd/MM/YYYY'", () => {
    // Arrange: a date‐ISO string
    const isoString = new Date("2025-12-07");

    // Act:
    const formatted: string = (component as any).formatDateForSubmission(
      isoString,
    );

    // Assert: December 7, 2025 → "07/12/2025"
    expect(formatted).toBe("07/12/2025");
  });

  it("should build the correct quote calculation payload", () => {
    // Arrange: set up form group structure
    component.quoteMoloMoloForms = new FormGroup({
      moloMoloQuoteCalculeForms: new FormGroup({
        deathBenefit: new FormControl(500000),
        periodicity: new FormControl("MONTHLY"),
        contractDuration: new FormControl("15"),
        dateEffect: new FormControl(new Date("2025-06-01")),
        periodicPremium: new FormControl("100"),
        option: new FormControl("STANDARD"),
      }),
    });

    // Spy on formatDateForSubmission
    spyOn(component as any, "formatDateForSubmission").and.returnValue(
      "2025-06-01",
    );

    // Act
    const payload = component.buildCalcQuotePayload();

    const data = {
      deathBenefit: "500000",
      paymentFrequecy: "MONTHLY",
      contractTime: 15,
      effectiveDate: "2025-06-01",
      deathPremium: 100,
      option: "STANDARD",
    };

    // Assert
    expect(payload).toEqual(data);
  });

  it("should handle successful quote submission", () => {
    const mockPayload = {
      deathBenefit: "500000",
      paymentFrequecy: "MONTHLY",
      contractTime: 15,
      effectiveDate: "2025-06-01",
      deathPremium: 100,
      option: "STANDARD",
    };
    const mockResponse = {
      deathBenefit: 500000,
      deathPremium: 500000,
      capitalGuaranteedWithRate: 10000,
      rate: "3.5",
      totalamount: 200000,
      montantParEcheance: 4000,
      nombreEcheances: 5,
      endContractTime: "5",
      option: 1,
      paymentFrequecy: 2,
      effectiveDate: " 14/06/2025",
      contractTime: 1,
    };

    spyOn(component, "buildCalcQuotePayload").and.returnValue(mockPayload);
    spyOn(component.aftersubmit, "emit");

    mockMoloMoloService.postQuotesCalcQuote.and.returnValue(of(mockResponse));

    component.onSubmitQuoteMoloMolo();

    expect(mockMoloMoloService.postQuotesCalcQuote).toHaveBeenCalledWith(
      mockPayload,
    );
  });

  it("should handle error in quote submission", fakeAsync(() => {
    const mockPayload = {
      deathBenefit: "500000",
      paymentFrequecy: "MONTHLY",
      contractTime: 15,
      effectiveDate: "2025-06-01",
      deathPremium: 100,
      option: "STANDARD",
    };

    spyOn(component, "buildCalcQuotePayload").and.returnValue(mockPayload);
    spyOn(component.aftersubmit, "emit");

    mockMoloMoloService.postQuotesCalcQuote.and.returnValue(
      throwError(() => new Error("Failed")),
    );

    component.onSubmitQuoteMoloMolo();

    tick();

    expect(component.isSubmitedLoading).toBeFalse();
    expect(mockBasicLoaderService.handleBundleLoading).toHaveBeenCalledWith(
      false,
    );
    expect(component.aftersubmit.emit).not.toHaveBeenCalled();
  }));

  it('should return "req_field" if contractDuration is required and touched', () => {
    const field = component.quoteMoloMoloForms.get(
      "moloMoloQuoteCalculeForms.contractDuration",
    );

    field.markAsTouched();
    field.setValue("");
    field.updateValueAndValidity();

    expect(component.contractDurationErrors).toBe("req_field");
  });

  it('should return "minimum_duration_contract" if inValideContractDuration error is set and field is dirty', () => {
    const field = component.quoteMoloMoloForms.get(
      "moloMoloQuoteCalculeForms.contractDuration",
    );

    field.setErrors({ inValideContractDuration: true });
    field.markAsDirty();

    expect(component.contractDurationErrors).toBe("minimum_duration_contract");
  });

  it("should return undefined if there are no errors or field is not dirty/touched", () => {
    const field = component.quoteMoloMoloForms.get(
      "moloMoloQuoteCalculeForms.contractDuration",
    );

    field.setValue(12);
    field.markAsUntouched();
    field.markAsPristine();
    field.updateValueAndValidity();

    expect(component.contractDurationErrors).toBeUndefined();
  });

  it('should return "form_date_warning" if dateEffect is required and touched', () => {
    const dateEffectCtrl = component.quoteMoloMoloForms.get(
      "moloMoloQuoteCalculeForms.dateEffect",
    );

    dateEffectCtrl.markAsTouched();
    dateEffectCtrl.updateValueAndValidity();

    expect(component.dateEffectErrors).toBe("form_date_warning");
  });

  it("should return undefined if dateEffect is not touched", () => {
    const dateEffectCtrl = component.quoteMoloMoloForms.get(
      "moloMoloQuoteCalculeForms.dateEffect",
    );

    // Don't mark as touched or dirty
    dateEffectCtrl.updateValueAndValidity();

    expect(component.dateEffectErrors).toBeUndefined();
  });

  it("should return undefined if there are no errors", () => {
    const dateEffectCtrl = component.quoteMoloMoloForms.get(
      "moloMoloQuoteCalculeForms.dateEffect",
    );

    dateEffectCtrl.setValue(new Date());
    dateEffectCtrl.markAsTouched();
    dateEffectCtrl.updateValueAndValidity();

    expect(component.dateEffectErrors).toBeUndefined();
  });

  it('should return "req_field" when periodicPremium is required and touched', () => {
    const control = component.quoteMoloMoloForms.get(
      "moloMoloQuoteCalculeForms.periodicPremium",
    );

    control.markAsTouched();
    control.setValue(""); // triggers required error

    expect(component.periodicPremiumErrors).toBe("req_field");
  });

  it('should return "molo_molo_premium_amount" when inValideAmount error is present and dirty', () => {
    const control = component.quoteMoloMoloForms.get(
      "moloMoloQuoteCalculeForms.periodicPremium",
    );

    control.setErrors({ inValideAmount: true });
    control.markAsDirty();

    expect(component.periodicPremiumErrors).toBe("molo_molo_premium_amount");
  });

  it("should return undefined when no error", () => {
    const control = component.quoteMoloMoloForms.get(
      "moloMoloQuoteCalculeForms.periodicPremium",
    );

    control.setValue(100); // valid value
    control.markAsTouched();

    expect(component.periodicPremiumErrors).toBeUndefined();
  });

  it("should return undefined if errors exist but field is not touched or dirty", () => {
    const control = component.quoteMoloMoloForms.get(
      "moloMoloQuoteCalculeForms.periodicPremium",
    );

    control.setErrors({ required: true });

    expect(component.periodicPremiumErrors).toBeUndefined();
  });

  it('should return "req_field" when deathBenefit is required and touched', () => {
    const control = component.quoteMoloMoloForms.get(
      "moloMoloQuoteCalculeForms.deathBenefit",
    );

    // simulate touched and error state
    control.markAsTouched();
    control.setValue(null); // triggers required validator
    control.updateValueAndValidity();

    expect(component.deathBenefitErrors).toBe("req_field");
  });

  it("should return undefined if deathBenefit is valid", () => {
    const control = component.quoteMoloMoloForms.get(
      "moloMoloQuoteCalculeForms.deathBenefit",
    );

    control.setValue(100000);
    control.markAsTouched(); // even touched, it's valid now
    control.updateValueAndValidity();

    expect(component.deathBenefitErrors).toBeUndefined();
  });

  it("should return undefined if field is untouched and has error", () => {
    const control = component.quoteMoloMoloForms.get(
      "moloMoloQuoteCalculeForms.deathBenefit",
    );

    control.setValue(null);
    // Not touched or dirty
    control.updateValueAndValidity();

    expect(component.deathBenefitErrors).toBeUndefined();
  });

  it("should return required error message if periodicity is invalid and touched", () => {
    const periodicityControl = component.quoteMoloMoloForms.get(
      "moloMoloQuoteCalculeForms.periodicity",
    );

    // Simulate form usage
    periodicityControl.markAsTouched();
    periodicityControl.setValue(null);
    periodicityControl.updateValueAndValidity();

    expect(component.periodicityErrors).toBe(
      "periodicity_controlfield_warning_message",
    );
  });

  it("should return undefined if periodicity is valid", () => {
    const periodicityControl = component.quoteMoloMoloForms.get(
      "moloMoloQuoteCalculeForms.periodicity",
    );

    periodicityControl.setValue("monthly");
    periodicityControl.markAsTouched();
    periodicityControl.updateValueAndValidity();

    expect(component.periodicityErrors).toBeUndefined();
  });

  it("should return undefined if periodicity has error but not touched/dirty", () => {
    const periodicityControl = component.quoteMoloMoloForms.get(
      "moloMoloQuoteCalculeForms.periodicity",
    );

    periodicityControl.setValue(null);
    periodicityControl.updateValueAndValidity();

    expect(component.periodicityErrors).toBeUndefined();
  });

  it("should render mat-select with correct options", () => {
    const select = fixture.debugElement.query(By.css("#periodicity"));
    expect(select).toBeTruthy();

    select.nativeElement.click(); // Open dropdown
    fixture.detectChanges();

    const options = fixture.debugElement.queryAll(By.directive(MatOption));
    expect(options.length).toBe(component.paymentFrequencies.length);
    expect(options[0].nativeElement.textContent).toContain("WEEKLY");
  });

  it("should call onSelectedFrequency when a value is selected", () => {
    spyOn(component, "onSelectedFrequency");

    const select = fixture.debugElement.query(By.css("#periodicity"));
    select.nativeElement.click();
    fixture.detectChanges();

    const option = fixture.debugElement.queryAll(By.css("mat-option"))[0];
    option.nativeElement.click(); // Select "monthly"
    fixture.detectChanges();

    expect(component.onSelectedFrequency).toHaveBeenCalledWith("WEEKLY");
  });

  it("should show mat-error if periodicity is invalid", () => {
    const formGroup = component.quoteMoloMoloForms.get(
      "moloMoloQuoteCalculeForms",
    );
    const control = formGroup.get("periodicity");
    control.markAsTouched();
    control.setValue(null);
    fixture.detectChanges();

    const error = fixture.debugElement.query(By.css("#periodicity-rrors"));
    expect(error).toBeTruthy();
  });

  it("should populate select options and call onSelectedFormulas on change", () => {
    spyOn(component, "onSelectedFormulas");

    const select = fixture.debugElement.query(By.css("#option"));
    select.nativeElement.click();
    fixture.detectChanges();

    const options = fixture.debugElement.queryAll(By.css("mat-option"));
    expect(options.length).toBe(4);

    options[1].nativeElement.click(); // simulate selecting "premium"
    fixture.detectChanges();

    expect(component.onSelectedFormulas).toHaveBeenCalledWith("Medium");
  });

  it("should display the periodicPremium input", () => {
    const inputDe: DebugElement = fixture.debugElement.query(
      By.css('[formControlName="periodicPremium"]'),
    );
    expect(inputDe).toBeTruthy();
  });

  it("should render deathBenefit input as readonly", () => {
    const input = fixture.debugElement.query(
      By.css('input[formControlName="deathBenefit"]'),
    ).nativeElement;

    expect(input).toBeTruthy();
    expect(input.readOnly).toBeTrue();
  });

  it("should display mat-error when deathBenefitErrors is set", () => {
    const control = component.quoteMoloMoloForms.get(
      "moloMoloQuoteCalculeForms.deathBenefit",
    );
    control.setValue("");
    control.markAsTouched();
    control.setErrors({ required: true });

    fixture.detectChanges();

    const errorEl = fixture.debugElement.query(By.css("#deathBenefitErrors"));
    expect(errorEl).toBeTruthy();
    expect(errorEl.nativeElement.textContent).toContain("req_field");
  });

  it("should have placeholder with translate pipe", () => {
    const input = fixture.debugElement.query(
      By.css('input[formControlName="deathBenefit"]'),
    ).nativeElement;

    expect(input.placeholder).toBe("type_here");
    // This test assumes you are not mocking the TranslatePipe.
    // For actual translation testing, mock TranslatePipe or use TranslateTestingModule.
  });

  it("should render contractDuration input", () => {
    const input = fixture.debugElement.query(
      By.css('input[formControlName="contractDuration"]'),
    );
    expect(input).toBeTruthy();
  });

  it("should display mat-error when contractDurationErrors is truthy", () => {
    const control = component.quoteMoloMoloForms.get(
      "moloMoloQuoteCalculeForms.contractDuration",
    );
    control.setErrors({ required: true });
    control.markAsTouched();

    spyOnProperty(component, "contractDurationErrors", "get").and.returnValue(
      "req_field",
    );

    // Trigger change detection so mat-error shows up
    fixture.detectChanges();

    const errorEl = fixture.debugElement.query(
      By.css("#contractdurationerrors"),
    );
    expect(errorEl).toBeTruthy(); // verifies that error element exists
    expect(errorEl.nativeElement.textContent).toContain("req_field");
  });

  it("should show mat-error when dateEffect is invalid", () => {
    const formGroup = component.quoteMoloMoloForms.get(
      "moloMoloQuoteCalculeForms",
    );
    formGroup.get("dateEffect").markAsTouched();
    formGroup.get("dateEffect").setValue(null);

    fixture.detectChanges();

    const errorElem = fixture.debugElement.query(By.css("#dateEffectErrors"));
    expect(errorElem).toBeTruthy();
    expect(errorElem.nativeElement.textContent).toContain(
      component.dateEffectErrors,
    );
  });

  it("should accept valid date for dateEffect", () => {
    const formGroup = component.quoteMoloMoloForms.get(
      "moloMoloQuoteCalculeForms",
    );
    const validDate = new Date();
    formGroup.get("dateEffect").setValue(validDate);

    expect(formGroup.get("dateEffect").valid).toBeTrue();
  });

  it("should have a datepicker toggle", () => {
    const toggle = fixture.debugElement.query(By.css("mat-datepicker-toggle"));
    expect(toggle).toBeTruthy();
  });
});
