import { ComponentFixture, TestBed } from "@angular/core/testing";

import { PaymentFormsComponent } from "./payment-forms.component";
import {
  TranslateModule,
  TranslateLoader,
  TranslateFakeLoader,
} from "@ngx-translate/core";
import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MAT_DATE_LOCALE, MatNativeDateModule } from "@angular/material/core";
import { MatIconModule } from "@angular/material/icon";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { By } from "@angular/platform-browser";
import { MatSelectModule } from "@angular/material/select";

describe("PaymentFormsComponent", () => {
  let component: PaymentFormsComponent;
  let fixture: ComponentFixture<PaymentFormsComponent>;
  let formBuilder: FormBuilder;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PaymentFormsComponent],
      imports: [
        FormsModule,
        MatFormFieldModule,
        MatInputModule,
        ReactiveFormsModule,
        MatDatepickerModule,
        MatNativeDateModule,
        MatSelectModule,
        MatIconModule,
        BrowserAnimationsModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader,
          },
        }),
      ],
      providers: [{ provide: MAT_DATE_LOCALE, useValue: "fr" }],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PaymentFormsComponent);
    component = fixture.componentInstance;
    formBuilder = TestBed.inject(FormBuilder);

    component.subscriptionSteperForms = formBuilder.group({
      paySummaryForms: formBuilder.group({
        productName: ["", Validators.required],
        amount: ["", [Validators.required]],
        operatorFee: [""],
        totalAmount: ["", [Validators.required]],
        agencyCode: ["", Validators.required],
        reciptId: [""],
        datePaymnt: ["", Validators.required],
        paymentMethod: ["", Validators.required],
        phnPhoneNo: [
          "",
          [
            Validators.required,
            Validators.pattern("^[0-9]*$"),
            Validators.minLength(10),
            Validators.maxLength(10),
          ],
        ],
      }),
    });

    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  describe("Traveler information forms", () => {
    it("should bind the FormGroup to the form element", () => {
      const formElement = fixture.debugElement.query(
        By.css("#pay-summary-forms"),
      );

      expect(formElement).toBeTruthy();
      expect(
        component.subscriptionSteperForms.get("paySummaryForms"),
      ).toBeTruthy();
    });

    it("has product name input", () => {
      const productName = fixture.nativeElement as HTMLElement;
      const label = productName.querySelector("mat-label[for=productName");
      const input = productName.querySelector(
        'input[formControlName="productName"]',
      );
      expect(label).toBeTruthy();
      expect(input).toBeTruthy();
      expect(label?.textContent).toContain("pdt_name");
    });

    it("has amount input", () => {
      const amtField = fixture.nativeElement as HTMLElement;
      const label = amtField.querySelector("mat-label[for=amount");
      const input = amtField.querySelector('input[formControlName="amount"]');
      expect(label).toBeTruthy();
      expect(input).toBeTruthy();
      expect(label?.textContent).toContain("amt");
    });

    it("has operator fee input", () => {
      const operatorFeeField = fixture.nativeElement as HTMLElement;
      const label = operatorFeeField.querySelector("mat-label[for=operatorFee");
      const input = operatorFeeField.querySelector(
        'input[formControlName="operatorFee"]',
      );
      expect(label).toBeTruthy();
      expect(input).toBeTruthy();
      expect(label?.textContent).toContain("oprte_fee");
    });

    it("has total amount input", () => {
      const totalAmountField = fixture.nativeElement as HTMLElement;
      const label = totalAmountField.querySelector("mat-label[for=totalAmount");
      const input = totalAmountField.querySelector(
        'input[formControlName="totalAmount"]',
      );
      expect(label).toBeTruthy();
      expect(input).toBeTruthy();
      expect(label?.textContent).toContain("tot_pay_amt");
    });

    it("has agency codeinput", () => {
      const totalAmountField = fixture.nativeElement as HTMLElement;
      const label = totalAmountField.querySelector("mat-label[for=agencyCode");
      const input = totalAmountField.querySelector(
        'input[formControlName="agencyCode"]',
      );
      expect(label).toBeTruthy();
      expect(input).toBeTruthy();
      expect(label?.textContent).toContain("agncy_cde");
    });

    it("has date paymnt input", () => {
      const totalAmountField = fixture.nativeElement as HTMLElement;
      const label = totalAmountField.querySelector("mat-label[for=datePaymnt");
      const input = totalAmountField.querySelector(
        'input[formControlName="datePaymnt"]',
      );
      expect(label).toBeTruthy();
      expect(input).toBeTruthy();
      expect(label?.textContent).toContain("dt_o_pymnt");
    });

    it("has payment Method input", () => {
      const totalAmountField = fixture.nativeElement as HTMLElement;
      const label = totalAmountField.querySelector(
        "mat-label[for='paymentMethod']",
      );
      const input = totalAmountField.querySelector(
        'mat-select[formControlName="paymentMethod"]',
      );
      expect(label).toBeTruthy();
      expect(input).toBeTruthy();
      expect(label?.textContent).toContain("typ_o_pymnt");
    });

    it("has phone No input", () => {
      const totalAmountField = fixture.nativeElement as HTMLElement;
      const label = totalAmountField.querySelector("mat-label[for=phnPhoneNo");
      const input = totalAmountField.querySelector(
        'input[formControlName="phnPhoneNo"]',
      );
      expect(label).toBeTruthy();
      expect(input).toBeTruthy();
      expect(label?.textContent).toContain("phn");
    });

    it("should display the previous and save buttons", () => {
      const previousButton = fixture.debugElement.query(
        By.css("#matStepperPrevious"),
      );
      const saveButton = fixture.debugElement.query(
        By.css("button[type='submit']"),
      );

      expect(previousButton).toBeTruthy();
      expect(saveButton).toBeTruthy();
    });

    it("should disable the save button if form is invalid or loading", () => {
      // Case 1: Form is invalid
      component.subscriptionSteperForms
        .get("paySummaryForms")
        ?.setErrors({ invalid: true });
      fixture.detectChanges();
      const saveButton = fixture.debugElement.query(
        By.css("button[type='submit']"),
      ).nativeElement;
      expect(saveButton.disabled).toBeTrue();

      // Case 2: Loading state is true
      component.isSubmitedLoading = true;
      component.subscriptionSteperForms.get("paySummaryForms")?.setErrors(null); // form is valid
      fixture.detectChanges();
      expect(saveButton.disabled).toBeTrue();
    });

    it("should call handleSaveSubmited() when save button is clicked", () => {
      // Set the form to valid so the button is enabled
      component.subscriptionSteperForms.get("paySummaryForms")?.setErrors(null);
      component.isSubmitedLoading = false;
      fixture.detectChanges();

      spyOn(component, "handleSaveSubmited");

      const saveButton = fixture.debugElement.query(
        By.css("button.save-button"),
      );

      // Trigger the click event
      saveButton.triggerEventHandler("click", null);

      // Ensure the method was called
      expect(component.handleSaveSubmited).toHaveBeenCalled();
    });

    it("should add the spinner class when isSubmitedLoading is true", () => {
      component.isSubmitedLoading = true;
      fixture.detectChanges();

      const saveButton = fixture.debugElement.query(
        By.css("button.save-button"),
      ).nativeElement;
      expect(saveButton.classList).toContain("spinner");
    });
  });

  describe("Validation", () => {
    const testCase = [
      {
        field: "productName",
        value: "Assurance voyage",
        error: "productFieldRequired",
      },
      {
        field: "amount",
        value: "9000",
        error: "amountFieldRequired",
      },
      {
        field: "totalAmount",
        value: "10000",
        error: "totalAmountFieldRequired",
      },
      {
        field: "agencyCode",
        value: "DP-4578",
        error: "agentCodeFieldRequired",
      },
      {
        field: "paymentMethod",
        value: "MP001",
        error: "paymentMethodFieldRequired",
      },
    ];
    testCase.forEach(({ field, value, error }) => {
      it(`should return "${error}" when ${field} is invalid and touched`, () => {
        const productNameControl = component.subscriptionSteperForms
          ?.get("paySummaryForms")
          ?.get(field);

        // Set the control to be invalid and touched
        productNameControl?.setValue("");
        productNameControl?.markAsTouched();
        productNameControl?.markAsDirty();

        fixture.detectChanges(); // trigger change detection
        const formField = fixture.nativeElement as HTMLElement;
        const validationElement = formField.querySelector(
          `mat-error[data-testId="${field}-validation"]`,
        );
        expect(validationElement?.textContent.trim()).toBe(error);
      });

      it(`should return undefined when ${field} is valid`, () => {
        const input = component.subscriptionSteperForms
          ?.get("paySummaryForms")
          ?.get(`${field}`);

        // Set the control to be valid
        input?.setValue(value);
        input?.markAsTouched();
        input?.markAsDirty();

        fixture.detectChanges(); // trigger change detection
        const formField = fixture.nativeElement as HTMLElement;
        const validationElement = formField.querySelector(
          `mat-error[data-testId="${field}-validation"]`,
        );
        expect(validationElement?.textContent).toBeUndefined();
      });
    });

    it('should return "req_field" when phnPhoneNo is required and touched', () => {
      const phnPhoneNoControl = component.subscriptionSteperForms
        ?.get("paySummaryForms")
        ?.get("phnPhoneNo");

      // Set control to be invalid (required) and touched
      phnPhoneNoControl?.setValue("");
      phnPhoneNoControl?.markAsTouched();
      phnPhoneNoControl?.markAsDirty();

      fixture.detectChanges(); // Trigger change detection

      expect(component.phnPhoneNoErrors).toBe("req_field");
    });

    it('should return "allow_only_number_warning" when phnPhoneNo contains non-numeric characters', () => {
      const phnPhoneNoControl = component.subscriptionSteperForms
        ?.get("paySummaryForms")
        ?.get("phnPhoneNo");

      // Set control to be invalid (non-numeric input) and touched
      phnPhoneNoControl?.setValue("abc123");
      phnPhoneNoControl?.markAsTouched();
      phnPhoneNoControl?.markAsDirty();

      fixture.detectChanges(); // Trigger change detection

      expect(component.phnPhoneNoErrors).toBe("allow_only_number_warning");
    });

    it('should return "phone_number_warning" when phnPhoneNo has fewer digits than required', () => {
      const phnPhoneNoControl = component.subscriptionSteperForms
        ?.get("paySummaryForms")
        ?.get("phnPhoneNo");

      // Set control to be invalid (less than 10 digits) and touched
      phnPhoneNoControl?.setValue("12345");
      phnPhoneNoControl?.markAsTouched();
      phnPhoneNoControl?.markAsDirty();

      fixture.detectChanges(); // Trigger change detection

      expect(component.phnPhoneNoErrors).toBe("phone_number_warning");
    });

    it("should return undefined when phnPhoneNo is valid", () => {
      const phnPhoneNoControl = component.subscriptionSteperForms
        ?.get("paySummaryForms")
        ?.get("phnPhoneNo");

      // Set control to be valid (e.g., 10 digits)
      phnPhoneNoControl?.setValue("1234567890");
      phnPhoneNoControl?.markAsTouched();
      phnPhoneNoControl?.markAsDirty();

      fixture.detectChanges(); // Trigger change detection

      expect(component.phnPhoneNoErrors).toBeUndefined();
    });
  });
});
