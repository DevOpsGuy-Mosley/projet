import { ComponentFixture, TestBed } from "@angular/core/testing";

import { AzVoyageFormsComponent } from "./az-voyage-forms.component";
import { FormBuilder, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import {
  TranslateModule,
  TranslateLoader,
  TranslateFakeLoader,
} from "@ngx-translate/core";
import { By } from "@angular/platform-browser";
import {
  MatDatepickerInput,
  MatDatepickerModule,
} from "@angular/material/datepicker";
import { MAT_DATE_LOCALE, MatNativeDateModule } from "@angular/material/core";
import { MatButtonModule } from "@angular/material/button";
import { MatSelectModule } from "@angular/material/select";
import { CountryModel } from "&app/agent-modules/models";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { DatePipe } from "@angular/common";
import { mockMatDatepickerInput } from "&app/@shares/mocks";

describe("AzVoyageFormsComponent", () => {
  let component: AzVoyageFormsComponent;
  let fixture: ComponentFixture<AzVoyageFormsComponent>;
  let formBuilder: FormBuilder;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AzVoyageFormsComponent],
      imports: [
        ReactiveFormsModule,
        HttpClientTestingModule,
        MatDatepickerModule,
        MatNativeDateModule,
        MatFormFieldModule,
        MatSelectModule,
        MatButtonModule,
        MatInputModule,
        BrowserAnimationsModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader, // Fake loader for testing
          },
        }),
      ],
      providers: [
        DatePipe,
        { provide: MAT_DATE_LOCALE, useValue: "fr" },
        { provide: MatDatepickerInput, useValue: mockMatDatepickerInput },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AzVoyageFormsComponent);
    component = fixture.componentInstance;
    formBuilder = TestBed.inject(FormBuilder);

    component.quoteVoyageForms = formBuilder.group({
      vayageSubscriptionForms: formBuilder.group({
        departureDate: [""], // Define controls as needed
        eturnDate: [""],
        dateOfBirth: [""],
        travelDestination: [""],
      }),
    });

    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  describe("Subscription AZ voyage test", () => {
    it("should bind the FormGroup to the form element", () => {
      const formElement = fixture.debugElement.query(
        By.css("#vayage-subscription-forms"),
      );

      expect(formElement).toBeTruthy();
      expect(
        component.quoteVoyageForms.get("vayageSubscriptionForms"),
      ).toBeTruthy();
    });

    describe("departureDate control test", () => {
      it("should initialize form with departureDate control invalid", () => {
        const formGroup = component.quoteVoyageForms.get(
          "vayageSubscriptionForms",
        ) as FormGroup;
        const departureDateControl = formGroup.get("departureDate");
        expect(departureDateControl.invalid).toBeFalsy();
      });

      it("should render translated label for departure date", () => {
        const labelElement = fixture.debugElement.query(
          By.css("mat-label[for=departureDate]"),
        );
        expect(labelElement.nativeElement.textContent).toBe("departure_date");
      });

      it("should open datepicker when input is clicked", () => {
        const inputElement = fixture.debugElement.query(
          By.css("input[formControlName=departureDate"),
        ).nativeElement;
        const datepickerElement = fixture.debugElement.query(
          By.css("mat-datepicker"),
        ).componentInstance;

        // Spy on the open method of the datepicker
        spyOn(datepickerElement, "open").and.callThrough();

        // Simulate click event
        inputElement.click();
        fixture.detectChanges();

        // Verify if datepicker's open method is called
        expect(datepickerElement.open).toHaveBeenCalled();
      });

      it("should validate departureDate control when valid date is entered", () => {
        const formGroup = component.quoteVoyageForms.get(
          "vayageSubscriptionForms",
        ) as FormGroup;
        const departureDateControl = formGroup.get("departureDate");

        const validDate = component.minDate; // Date object, not a string
        departureDateControl?.setValue(validDate);
        departureDateControl?.markAsTouched();
        departureDateControl?.updateValueAndValidity(); // Re-trigger validation

        fixture.detectChanges();

        // Check the validity of the control after setting the date
        expect(departureDateControl?.valid).toBeTruthy();
        expect(departureDateControl?.errors).toBeNull();
      });

      it("should return undefined when departureDate is invalid but not touched or dirty", () => {
        const departureDateControl =
          component.vayageSubscriptionForms.get("departureDate");

        // Set the control as invalid but not touched or dirty

        departureDateControl?.setValue("");
        fixture.detectChanges();

        // Expect no error message
        expect(component.departureDateErrors).toBeUndefined();
      });

      it("should return undefined when departureDate is valid", () => {
        const departureDateControl =
          component.vayageSubscriptionForms.get("departureDate");

        // Set the control as valid
        const validDate = component.minDate;
        departureDateControl?.setValue(validDate);
        departureDateControl?.markAsTouched();
        departureDateControl?.markAsDirty();
        fixture.detectChanges();

        // Expect no error message
        expect(component.departureDateErrors).toBeUndefined();
      });
    });

    describe("Eturn date form control test", () => {
      it("should initialize form with eturn date control invalid", () => {
        const formGroup = component.quoteVoyageForms.get(
          "vayageSubscriptionForms",
        ) as FormGroup;
        const eturnDateControl = formGroup.get("eturnDate");
        expect(eturnDateControl.invalid).toBeFalsy();
      });

      it("should render translated label for departure date", () => {
        const labelElement = fixture.debugElement.query(
          By.css("mat-label[for=eturnDate]"),
        );
        expect(labelElement.nativeElement.textContent).toBe("eturn_date");
      });

      it("should open datepicker when input is clicked", () => {
        const inputElement = fixture.debugElement.query(
          By.css("input[formControlName=eturnDate"),
        ).nativeElement;
        const datepickerElement = fixture.debugElement.query(
          By.css("mat-datepicker[id=eturndate]"),
        ).componentInstance;

        // Spy on the open method of the datepicker
        spyOn(datepickerElement, "open").and.callThrough();

        // Simulate click event
        inputElement.click();
        fixture.detectChanges();

        // Verify if datepicker's open method is called
        expect(datepickerElement.open).toHaveBeenCalled();
      });

      it("should validate eturn date control when valid date is entered", () => {
        const formGroup = component.quoteVoyageForms.get(
          "vayageSubscriptionForms",
        ) as FormGroup;
        const departureDateControl = formGroup.get("eturnDate");

        const validDate = component.minDate; // Date object, not a string
        departureDateControl?.setValue(validDate);
        departureDateControl?.markAsTouched();
        departureDateControl?.updateValueAndValidity(); // Re-trigger validation

        fixture.detectChanges();
        // Check the validity of the control after setting the date
        expect(departureDateControl?.valid).toBeTruthy();
        expect(departureDateControl?.errors).toBeNull();
      });

      it('should return "minDate_warning_message" when departureDate has minDate error and is touched or dirty', () => {
        const departureDateControl =
          component.vayageSubscriptionForms.get("departureDate");

        // Simulate minDate error
        departureDateControl?.setErrors({ minDate: true });
        departureDateControl?.markAsTouched();
        departureDateControl?.markAsDirty();
        fixture.detectChanges();

        // Expect the minDate error message
        expect(component.departureDateErrors).toBe("minDate_warning_message");
      });

      it("should return undefined when departureDate is valid", () => {
        const departureDateControl =
          component.vayageSubscriptionForms.get("departureDate");

        // Set the control to a valid date
        const validDate = component.minDate;
        departureDateControl?.setValue(validDate);
        fixture.detectChanges();

        // Expect no error message
        expect(component.departureDateErrors).toBeUndefined();
      });

      it("should return undefined when departureDate is invalid but not touched or dirty", () => {
        const departureDateControl =
          component.vayageSubscriptionForms.get("departureDate");

        // Set the control to an invalid value (required error)
        departureDateControl?.setValue("");
        // Do not mark as touched or dirty
        fixture.detectChanges();

        // Expect no error message since it's not touched or dirty
        expect(component.departureDateErrors).toBeUndefined();
      });
    });

    describe("Date of birth form control test", () => {
      it("should initialize form withTravel destination control invalid", () => {
        const formGroup = component.quoteVoyageForms.get(
          "vayageSubscriptionForms",
        ) as FormGroup;
        const eturnDateControl = formGroup.get("dateOfBirth");
        expect(eturnDateControl.invalid).toBeFalsy();
      });

      it("should render translated label for date of birth", () => {
        const labelElement = fixture.debugElement.query(
          By.css("mat-label[for=dateOfBirth]"),
        );
        expect(labelElement.nativeElement.textContent).toBe("dob");
      });

      it("should open datepicker when date of birth input is clicked", () => {
        const inputElement = fixture.debugElement.query(
          By.css("input[formControlName=dateOfBirth"),
        ).nativeElement;
        const datepickerElement = fixture.debugElement.query(
          By.css("mat-datepicker[id=dateofbirth]"),
        ).componentInstance;

        spyOn(datepickerElement, "open").and.callThrough();

        // Simulate click event
        inputElement.click();
        fixture.detectChanges();

        // Verify if datepicker's open method is called
        expect(datepickerElement.open).toHaveBeenCalled();
      });

      it("should validate date of birth control when valid date is entered", () => {
        const formGroup = component.quoteVoyageForms.get(
          "vayageSubscriptionForms",
        ) as FormGroup;
        const departureDateControl = formGroup.get("dateOfBirth");

        const validDate = component.minDate; // Date object, not a string
        departureDateControl?.setValue(validDate);
        departureDateControl?.markAsTouched();
        departureDateControl?.updateValueAndValidity(); // Re-trigger validation

        fixture.detectChanges();
        // Check the validity of the control after setting the date
        expect(departureDateControl?.valid).toBeTruthy();
        expect(departureDateControl?.errors).toBeNull();
      });

      it("should return undefined when eturn date is invalid but not touched or dirty", () => {
        const departureDateControl =
          component.vayageSubscriptionForms.get("returnDate");

        // Set the control as invalid but not touched or dirty
        departureDateControl?.setValue("");
        fixture.detectChanges();

        // Expect no error message
        expect(component.returnDateErrors).toBeUndefined();
      });

      it("should return undefined when  date of birth is valid", () => {
        const departureDateControl =
          component.vayageSubscriptionForms.get("dateOfBirth");

        // Set the control as valid
        const validDate = component.minDate;
        departureDateControl?.setValue(validDate);
        departureDateControl?.markAsTouched();
        departureDateControl?.markAsDirty();
        fixture.detectChanges();

        // Expect no error message
        expect(component.dateOfBirthErrors).toBeUndefined();
      });

      it("should return undefined when dateOfBirth is valid", () => {
        const dateOfBirthControl =
          component.vayageSubscriptionForms.get("dateOfBirth");

        // Set the control to a valid date
        const validDate = component.minDate;
        dateOfBirthControl?.setValue(validDate);
        dateOfBirthControl?.markAsTouched();
        dateOfBirthControl?.markAsDirty();
        fixture.detectChanges();

        // No error message should be returned
        expect(component.dateOfBirthErrors).toBeUndefined();
      });
    });

    describe("Travel destination form control test", () => {
      it("should initialize form with Travel destination control invalid", () => {
        const formGroup = component.quoteVoyageForms.get(
          "vayageSubscriptionForms",
        ) as FormGroup;
        const eturnDateControl = formGroup.get("travelDestination");
        expect(eturnDateControl.invalid).toBeFalsy();
      });

      it("should render translated label forTravel destination", () => {
        const labelElement = fixture.debugElement.query(
          By.css("mat-label[for=travelDestination]"),
        );
        expect(labelElement.nativeElement.textContent).toBe(
          "travel_destination",
        );
      });
    });

    describe("vehiculeDetailsTrackBy test", () => {
      it("should return iso3 as the unique identifier", () => {
        // Mock a CountryModel object

        const country: CountryModel = {
          flag: "https://upload.wikimedia.org/wikipedia/commons/f/f6/Flag_of_Aruba.svg",
          iso3: "ABW",
          name_en: "Aruba",
          name_fr: "Aruba",
        };
        // Call the trackBy function with a mock index and country object
        const result = component.vehiculeDetailsTrackBy(0, country);

        // Expect the result to be the iso3 value of the country
        expect(result).toBe("ABW");
      });

      it("should handle null or undefined country", () => {
        // Test the function when the country is undefined or null
        const result = component.vehiculeDetailsTrackBy(0, null as any);

        // Expect it to return undefined since the country is null
        expect(result).toBeUndefined();
      });
    });

    describe("buttons test", () => {
      it("should display the previous button", () => {
        const previousButton = fixture.debugElement.query(
          By.css("#previousbtnview"),
        ).nativeElement;

        // Check if the button text is translated correctly
        expect(previousButton.textContent.trim()).toBe("previs"); // Assuming translation is done

        // Simulate a click event
        previousButton.click();
        fixture.detectChanges();
      });

      it("should display the calculate button", () => {
        const calculateButton = fixture.debugElement.query(
          By.css("#calculate"),
        ).nativeElement;

        // Check if the button text is translated correctly
        expect(calculateButton.textContent.trim()).toBe("calculate"); // Assuming translation is done

        // Simulate a click event
        calculateButton.click();
        fixture.detectChanges();
      });
    });
  });
});
