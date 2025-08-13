import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuotePackObsequeCalculeFormsComponent } from "./quote-pack-obseque-calcule-forms.component";
import {
  ReactiveFormsModule,
  FormsModule,
  FormBuilder,
  Validators,
  FormGroup,
} from "@angular/forms";
import {
  MAT_DATE_LOCALE,
  MatNativeDateModule,
  MatOptionModule,
} from "@angular/material/core";
import { MatSelectModule } from "@angular/material/select";
import { TranslateModule } from "@ngx-translate/core";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { mockMatDatepickerInput } from "&app/@shares/mocks";
import {
  MatDatepickerInput,
  MatDatepickerModule,
} from "@angular/material/datepicker";
import { CommonModule, DatePipe } from "@angular/common";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { MatButtonModule } from "@angular/material/button";
import { MatChipsModule } from "@angular/material/chips";
import { By } from "@angular/platform-browser";
import { PACK_OBSEQUE_OPTIONS } from "&app/@shares/constants/molo-molo";
import { QuoteCalculeFormsData } from "&app/agent-modules/models/pack-obseque.module";
// import { CustomDateAdapter } from "&app/@shares/mocks/CustomDateAdapterL";
// import { CdkStepper } from "@angular/cdk/stepper";

describe("QuotePackObsequeCalculeFormsComponent", () => {
  let component: QuotePackObsequeCalculeFormsComponent;
  let fixture: ComponentFixture<QuotePackObsequeCalculeFormsComponent>;
  let formBuilder: FormBuilder;
  // let currencyPipeSpy: jasmine.SpyObj<CurrencyPipe>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        BrowserAnimationsModule,
        QuotePackObsequeCalculeFormsComponent,
        ReactiveFormsModule,
        MatOptionModule,
        MatSelectModule,
        FormsModule,
        CommonModule,
        MatDatepickerModule,
        MatNativeDateModule,
        MatButtonModule,
        MatChipsModule,
        TranslateModule.forRoot({}),
      ],
      providers: [
        DatePipe,
        FormBuilder,
        ValidateDateOfBirthService,
        { provide: MAT_DATE_LOCALE, useValue: "fr" },
        { provide: MatDatepickerInput, useValue: mockMatDatepickerInput },
        // { provide: CdkStepper, useValue: {} },
        // { provide: CurrencyPipe, useValue: currencyPipeSpy },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(QuotePackObsequeCalculeFormsComponent);
    component = fixture.componentInstance;
    formBuilder = TestBed.inject(FormBuilder);

    component.quotePackObsequeForms = formBuilder.group({
      quoteCalculeForms: formBuilder.group({
        periodicity: ["", Validators.required],
        dateOfBirthInsured: [new Date(), Validators.required],
        dateEffect: [new Date(), Validators.required],
        insuredpersonsNumber: [0, Validators.required],
        dateOfBirthSpouse: [new Date()],
        hasAddSpouse: ["", Validators.required],
      }),
      quoteSaveForms: formBuilder.group({
        formulaOption: [PACK_OBSEQUE_OPTIONS[1], Validators.required],
      }),
    });

    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  describe("periodicityErrors", () => {
    it("should return undefined if periodicity is untouched and has errors", () => {
      const periodicity = component.quotePackObsequeForms.get(
        "quoteCalculeForms.periodicity",
      );
      periodicity.setValue("");
      periodicity.markAsUntouched();
      periodicity.markAsPristine();
      expect(component.periodicityErrors).toBeUndefined();
    });

    it("should return warning message if periodicity is touched and required error exists", () => {
      const periodicity = component.quotePackObsequeForms.get(
        "quoteCalculeForms.periodicity",
      );
      periodicity.setValue("");
      periodicity.markAsTouched();
      periodicity.markAsDirty();
      fixture.detectChanges();
      expect(component.periodicityErrors).toBe(
        "periodicity_controlfield_warning_message",
      );
    });

    it("should return undefined if periodicity has no errors", () => {
      const periodicity = component.quotePackObsequeForms.get(
        "quoteCalculeForms.periodicity",
      );
      periodicity.setValue("monthly");
      periodicity.markAsTouched();
      periodicity.markAsDirty();
      fixture.detectChanges();
      expect(component.periodicityErrors).toBeUndefined();
    });
  });
  describe("dateOfBirthInsuredErrors", () => {
    it('should return "pack_obseque_birth_date_insured_min_warning_message" if max error exists and field is touched', () => {
      const control = component.quotePackObsequeForms.get(
        "quoteCalculeForms.dateOfBirthInsured",
      );
      control.setValue(
        component.validateDateOfBirthService.dateOfBirthMaxAsDAte(),
      );
      control.markAsTouched();
      control.setErrors({ max: true });
      expect(component.dateOfBirthInsuredErrors).toBe(
        "pack_obseque_birth_date_insured_min_warning_message",
      );
    });

    it('should return "pack_obseque_birth_date_insured_max_warning_message" if min error exists and field is dirty', () => {
      const control = component.quotePackObsequeForms.get(
        "quoteCalculeForms.dateOfBirthInsured",
      );
      control.setValue(
        component.validateDateOfBirthService.dateOfBirthMaxAsDAte(),
      );
      control.markAsDirty();
      control.setErrors({ min: true });
      expect(component.dateOfBirthInsuredErrors).toBe(
        "pack_obseque_birth_date_insured_max_warning_message",
      );
    });
  });

  it('should return "pack_obseque_birth_date_insured_min_warning_message" if max error exists and field is touched', () => {
    const control = component.quotePackObsequeForms.get(
      "quoteCalculeForms.dateOfBirthInsured",
    );
    control.setValue(
      component.validateDateOfBirthService.dateOfBirthMaxAsDAte(),
    );
    control.markAsTouched();
    control.setErrors({ max: true });
    expect(component.dateOfBirthInsuredErrors).toBe(
      "pack_obseque_birth_date_insured_min_warning_message",
    );
  });

  it("should return undefined if no errors or not touched/dirty", () => {
    const control = component.quotePackObsequeForms.get(
      "quoteCalculeForms.dateOfBirthInsured",
    );
    control.setValue(new Date("2020-01-01"));
    control.markAsPristine();
    control.setErrors(null);
    expect(component.dateOfBirthInsuredErrors).toBeUndefined();
  });

  describe("insuredpersonsNumberErrors", () => {
    it('should return "insured_persons_number_warning_message" if required error exists and field is touched', () => {
      const control = component.quotePackObsequeForms.get(
        "quoteCalculeForms.insuredpersonsNumber",
      );
      control.setValue(null);
      control.markAsTouched();
      control.setErrors({ required: true });
      expect(component.insuredpersonsNumberErrors).toBe(
        "insured_persons_number_warning_message",
      );
    });

    it("should return undefined if no errors or not touched/dirty", () => {
      const control = component.quotePackObsequeForms.get(
        "quoteCalculeForms.insuredpersonsNumber",
      );
      control.setValue(2);
      control.markAsPristine();
      control.setErrors(null);
      expect(component.insuredpersonsNumberErrors).toBeUndefined();
    });
  });

  describe("hasAddSpouseErrors", () => {
    it('should return "has_add_spouse_warning_message" if required error exists and field is touched', () => {
      const control = component.quotePackObsequeForms.get(
        "quoteCalculeForms.hasAddSpouse",
      );
      control.setValue("");
      control.markAsTouched();
      control.setErrors({ required: true });
      expect(component.hasAddSpouseErrors).toBe(
        "has_add_spouse_warning_message",
      );
    });

    it("should return undefined if no errors or not touched/dirty", () => {
      const control = component.quotePackObsequeForms.get(
        "quoteCalculeForms.hasAddSpouse",
      );
      control.setValue("OUI");
      control.markAsPristine();
      control.setErrors(null);
      expect(component.hasAddSpouseErrors).toBeUndefined();
    });
  });

  describe("dateOfBirthSpouseErrors", () => {
    it('should return "spouse_date_of_birth_warning_message" if required error exists and field is touched', () => {
      const control = component.quotePackObsequeForms.get(
        "quoteCalculeForms.dateOfBirthSpouse",
      );
      control.setValue(null);
      control.markAsTouched();
      control.setErrors({ required: true });
      expect(component.dateOfBirthSpouseErrors).toBe(
        "spouse_date_of_birth_warning_message",
      );
    });

    it("should return undefined if no errors or not touched/dirty", () => {
      const control = component.quotePackObsequeForms.get(
        "quoteCalculeForms.dateOfBirthSpouse",
      );
      control.setValue(new Date("2020-01-01"));
      control.markAsPristine();
      control.setErrors(null);
      expect(component.dateOfBirthSpouseErrors).toBeUndefined();
    });
  });

  describe("dateEffectErrors", () => {
    it('should return "form_date_warning" if required error exists and field is touched', () => {
      const control = component.quotePackObsequeForms.get(
        "quoteCalculeForms.dateEffect",
      );
      control.setValue(null);
      control.markAsTouched();
      control.setErrors({ required: true });
      expect(component.dateEffectErrors).toBe("form_date_warning");
    });

    it("should return undefined if no errors or not touched/dirty", () => {
      const control = component.quotePackObsequeForms.get(
        "quoteCalculeForms.dateEffect",
      );
      control.setValue(new Date("2020-01-01"));
      control.markAsPristine();
      control.setErrors(null);
      expect(component.dateEffectErrors).toBeUndefined();
    });
  });

  describe("onCalculate", () => {
    it("should emit form data when onCalculate is called", () => {
      spyOn(component.handleAfterCalculate, "emit");
      component.onCalculate();
      expect(component.handleAfterCalculate.emit).toHaveBeenCalledWith(
        component.quotePackObsequeForms.value
          .quoteCalculeForms as QuoteCalculeFormsData,
      );
    });

    it("should disable button if form is invalid", () => {
      const formGroup = component.quotePackObsequeForms.get(
        "quoteCalculeForms",
      ) as FormGroup;
      formGroup.get("periodicity")?.setValue(""); // empty => invalid
      formGroup.updateValueAndValidity(); // recalc validity
      fixture.detectChanges(); // update DOM

      const buttonEl: HTMLButtonElement = fixture.debugElement.query(
        By.css("#calculate-button"),
      ).nativeElement;

      expect(formGroup.invalid).toBeTrue(); // ✅ sanity check
      expect(buttonEl.disabled).toBeTrue(); // ✅ now matches
    });

    it("should emit form data when onCalculate is called", () => {
      spyOn(component.handleAfterCalculate, "emit");
      component.onCalculate();
      expect(component.handleAfterCalculate.emit).toHaveBeenCalledWith(
        component.quotePackObsequeForms.value
          .quoteCalculeForms as QuoteCalculeFormsData,
      );
    });
  });
});
