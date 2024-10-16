import { ComponentFixture, TestBed } from "@angular/core/testing";

import { SubscriptionPaymentFormsComponent } from "./subscription-payment-forms.component";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { TranslateModule, TranslateService } from "@ngx-translate/core";
import { By } from "@angular/platform-browser";
import {
  MatDatepickerInput,
  MatDatepickerModule,
} from "@angular/material/datepicker";
import {
  DateAdapter,
  MAT_DATE_FORMATS,
  MAT_DATE_LOCALE,
  NativeDateAdapter,
} from "@angular/material/core";
import { mockMatDatepickerInput, MY_DATE_FORMATS } from "&app/@shares/mocks";
import { MatSelectModule } from "@angular/material/select";
import { MatSelectHarness } from "@angular/material/select/testing";
import { HarnessLoader } from "@angular/cdk/testing";
import { TestbedHarnessEnvironment } from "@angular/cdk/testing/testbed";

describe("SubscriptionPaymentFormsComponent", () => {
  let component: SubscriptionPaymentFormsComponent;
  let fixture: ComponentFixture<SubscriptionPaymentFormsComponent>;
  let formBuilder: FormBuilder;
  let translateService: TranslateService;
  let loader: HarnessLoader;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SubscriptionPaymentFormsComponent],
      providers: [
        { provide: MAT_DATE_FORMATS, useValue: MY_DATE_FORMATS },
        { provide: DateAdapter, useClass: NativeDateAdapter },
        { provide: MAT_DATE_LOCALE, useValue: "en-GB" },
        { provide: MatDatepickerInput, useValue: mockMatDatepickerInput },
      ],
      imports: [
        TranslateModule.forRoot(),
        ReactiveFormsModule,
        MatFormFieldModule,
        MatInputModule,
        NoopAnimationsModule,
        MatDatepickerModule,
        MatSelectModule,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SubscriptionPaymentFormsComponent);
    component = fixture.componentInstance;

    formBuilder = TestBed.inject(FormBuilder);
    translateService = TestBed.inject(TranslateService);
    loader = TestbedHarnessEnvironment.loader(fixture);

    translateService.setTranslation("en", {
      productFieldRequired: "Le Nom du produit est requis",
      payment_summary: "Résumé de paiement",
      amt: "Montant",
      amountFieldRequired: "Le Montant est requis",
      oprte_fee: "Frais d'opérateur",
      totalAmountFieldRequired: "Le Montant total est requis",
      tot_pay_amt: "Montant total à payer",
      pymnt_dtls: "Détails de paiement",
      agncy_cde: "Code de l'agence",
      agentCodeFieldRequired: "Code agent est requis",
      dt_o_pymnt: "Date de règlement",
      datePaymntFieldRequired: "La date de paiement est requis",
      typ_o_pymnt: "Type de paiement",
      paymentMethodFieldRequired: "Le Type de paiement est requis",
      phone_no: "Numéro de téléphone",
      phone_warning_message: "Veuillez saisir le numéro de téléphone",
    });
    // Use the default language
    translateService.use("en");

    component.subscriptionSteperForms = formBuilder.group({
      paymentForms: formBuilder.group({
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

  describe("should have subscription paiement forms summary", () => {
    it("should bind the FormGroup to the form element", () => {
      const formElement = fixture.debugElement.query(
        By.css("#subscriptionPaiement"),
      );

      expect(formElement).toBeTruthy();
      expect(
        component.subscriptionSteperForms.get("paymentForms"),
      ).toBeTruthy();
    });

    it("has payment summary", () => {
      const paymentHeaderElement = fixture.debugElement.query(
        By.css("h5[data-testId='paymentHeader']"),
      ).nativeElement;

      expect(paymentHeaderElement?.textContent).toContain("Résumé de paiement");
    });

    it("should have  payment details", () => {
      const paymentHeaderElement = fixture.debugElement.query(
        By.css("h5[data-testId='payment-details']"),
      ).nativeElement;

      expect(paymentHeaderElement?.textContent).toContain(
        "Détails de paiement",
      );
    });

    describe("should have product name  control", () => {
      it("has product name input", () => {
        const formGroup = component.subscriptionSteperForms.get("paymentForms");
        const productNameControl = formGroup?.get("productName");

        const productName = fixture.nativeElement as HTMLElement;
        const label = productName.querySelector("mat-label[for=productName");
        const input = productName.querySelector(
          'input[formControlName="productName"]',
        );
        expect(label).toBeTruthy();
        expect(input).toBeTruthy();
        expect(label?.textContent).toContain("pdt_name");
        expect(productNameControl?.valid).toBeFalse();
      });

      it(`should get product name Errors return "productName-validation" when title is invalid and touched`, () => {
        const formGroup = component.subscriptionSteperForms.get("paymentForms");
        const productNameControl = formGroup?.get("productName");

        productNameControl?.markAsTouched();
        productNameControl?.markAsDirty();
        productNameControl?.setValue("");

        fixture.detectChanges();

        const formField = fixture.nativeElement as HTMLElement;
        const validationElement = formField.querySelector(
          `mat-error[data-testId="productName-validation"]`,
        );
        expect(validationElement?.textContent.trim()).toBe(
          "Le Nom du produit est requis",
        );
        expect(productNameControl?.valid).toBeFalse();
      });

      it(`should get  product name errors return undefined when product name is valid`, () => {
        const input = component.subscriptionSteperForms
          ?.get("paymentForms")
          ?.get("productName");
        // Set the control to be valid
        input?.setValue("az-mrh");
        input?.markAsTouched();
        input?.markAsDirty();
        fixture.detectChanges(); // trigger change detection
        const formField = fixture.nativeElement as HTMLElement;
        const validationElement = formField.querySelector(
          `mat-error[data-testId="productName-validation"]`,
        );
        expect(validationElement?.textContent).toBeUndefined();
        expect(input?.valid).toBeTrue();
      });
    });

    describe("should have amount control", () => {
      it("has amount input", () => {
        const amtField = fixture.nativeElement as HTMLElement;
        const label = amtField.querySelector("mat-label[for=amount");
        const input = amtField.querySelector('input[formControlName="amount"]');
        expect(label).toBeTruthy();
        expect(input).toBeTruthy();
        expect(label?.textContent).toContain("Montant");
      });

      it(`should get amount errors return "amount-validation" when title is invalid and touched`, () => {
        const formGroup = component.subscriptionSteperForms.get("paymentForms");
        const productNameControl = formGroup?.get("amount");

        productNameControl?.markAsTouched();
        productNameControl?.markAsDirty();
        productNameControl?.setValue("");

        fixture.detectChanges();

        const formField = fixture.nativeElement as HTMLElement;
        const validationElement = formField.querySelector(
          `mat-error[data-testId="amount-validation"]`,
        );
        expect(validationElement?.textContent.trim()).toBe(
          "Le Montant est requis",
        );
        expect(productNameControl?.valid).toBeFalse();
      });

      it(`should get  amount errors return undefined when amount is valid`, () => {
        const input = component.subscriptionSteperForms
          ?.get("paymentForms")
          ?.get("amount");
        // Set the control to be valid
        input?.setValue("10000");
        input?.markAsTouched();
        input?.markAsDirty();
        fixture.detectChanges(); // trigger change detection
        const formField = fixture.nativeElement as HTMLElement;
        const validationElement = formField.querySelector(
          `mat-error[data-testId="amount-validation"]`,
        );
        expect(validationElement?.textContent).toBeUndefined();
        expect(input?.valid).toBeTrue();
      });
    });

    describe("should have operatorFee control", () => {
      it("has operatorFee input", () => {
        const amtField = fixture.nativeElement as HTMLElement;
        const label = amtField.querySelector("mat-label[for=operatorFee");
        const input = amtField.querySelector(
          'input[formControlName="operatorFee"]',
        );
        const operatorFeeControl = component.subscriptionSteperForms
          ?.get("paymentForms")
          ?.get("operatorFee");

        expect(label).toBeTruthy();
        expect(input).toBeTruthy();
        expect(label?.textContent).toContain("Frais d'opérateur");
        expect(operatorFeeControl?.valid).toBeTrue();
      });
    });

    describe("should have totalAmount control", () => {
      it("has totalAmount input", () => {
        const amtField = fixture.nativeElement as HTMLElement;
        const label = amtField.querySelector("mat-label[for=totalAmount");
        const input = amtField.querySelector(
          'input[formControlName="totalAmount"]',
        );
        expect(label).toBeTruthy();
        expect(input).toBeTruthy();
        expect(label?.textContent).toContain("Montant total à payer");
      });

      it(`should get total amount errors return "totalAmount-validation" when total amount is invalid and touched`, () => {
        const formGroup = component.subscriptionSteperForms.get("paymentForms");
        const productNameControl = formGroup?.get("totalAmount");

        productNameControl?.markAsTouched();
        productNameControl?.markAsDirty();
        productNameControl?.setValue("");

        fixture.detectChanges();

        const formField = fixture.nativeElement as HTMLElement;
        const validationElement = formField.querySelector(
          `mat-error[data-testId="totalAmount-validation"]`,
        );
        expect(validationElement?.textContent.trim()).toBe(
          "Le Montant total est requis",
        );
        expect(productNameControl?.valid).toBeFalse();
      });

      it(`should get   total amount errors return undefined when  total amount is valid`, () => {
        const input = component.subscriptionSteperForms
          ?.get("paymentForms")
          ?.get("totalAmount");
        // Set the control to be valid
        input?.setValue("20000");
        input?.markAsTouched();
        input?.markAsDirty();
        fixture.detectChanges(); // trigger change detection
        const formField = fixture.nativeElement as HTMLElement;
        const validationElement = formField.querySelector(
          `mat-error[data-testId="totalAmount-validation"]`,
        );
        expect(validationElement?.textContent).toBeUndefined();
        expect(input?.valid).toBeTrue();
      });
    });

    describe("should have agency code control", () => {
      it("has agency code  input", () => {
        const amtField = fixture.nativeElement as HTMLElement;
        const label = amtField.querySelector("mat-label[for=agencyCode");
        const input = amtField.querySelector(
          'input[formControlName="agencyCode"]',
        );
        expect(label).toBeTruthy();
        expect(input).toBeTruthy();
        expect(label?.textContent).toContain("Code de l'agence");
      });

      it(`should getagency code  errors return "agencyCode-validation" when total amount is invalid and touched`, () => {
        const formGroup = component.subscriptionSteperForms.get("paymentForms");
        const productNameControl = formGroup?.get("agencyCode");

        productNameControl?.markAsTouched();
        productNameControl?.markAsDirty();
        productNameControl?.setValue("");

        fixture.detectChanges();

        const formField = fixture.nativeElement as HTMLElement;
        const validationElement = formField.querySelector(
          `mat-error[data-testId="agencyCode-validation"]`,
        );
        expect(validationElement?.textContent.trim()).toBe(
          "Code agent est requis",
        );
        expect(productNameControl?.valid).toBeFalse();
      });

      it(`should get agency code  errors return undefined when agency code  is valid`, () => {
        const input = component.subscriptionSteperForms
          ?.get("paymentForms")
          ?.get("agencyCode");
        // Set the control to be valid
        input?.setValue("DP-4875");
        input?.markAsTouched();
        input?.markAsDirty();
        fixture.detectChanges(); // trigger change detection
        const formField = fixture.nativeElement as HTMLElement;
        const validationElement = formField.querySelector(
          `mat-error[data-testId="agencyCode-validation"]`,
        );
        expect(validationElement?.textContent).toBeUndefined();
        expect(input?.valid).toBeTrue();
      });
    });

    describe("should have payment date control", () => {
      it("should initialize  payment date controls and it  as valid if required and not selected", () => {
        const formGroup = component.subscriptionSteperForms.get("paymentForms");
        const effectiveDateControl = formGroup?.get("datePaymnt");

        const labelElement = fixture.debugElement.query(
          By.css("mat-label[for=datePaymnt]"),
        );
        effectiveDateControl?.setValue("");

        expect(effectiveDateControl).toBeTruthy(); // Form control exists
        expect(effectiveDateControl?.valid).toBeFalse(); // Initially invalid due to required validator
        expect(labelElement.nativeElement.textContent.trim()).toBe(
          "Date de règlement",
        );
        expect(effectiveDateControl?.valid).toBeFalse(); // Should be invalid initially
      });

      it("should open payment date datepicker when input is clicked", () => {
        const inputElement = fixture.debugElement.query(
          By.css("input[formControlName=datePaymnt"),
        ).nativeElement;
        const datepickerElement = fixture.debugElement.query(
          By.css("mat-datepicker[data-testId='datePaymnt']"),
        ).componentInstance;

        const formGroup = component.subscriptionSteperForms.get("paymentForms");
        const datePaymntControl = formGroup?.get("datePaymnt");

        // Spy on the open method of the datepicker
        spyOn(datepickerElement, "open").and.callThrough();

        // Simulate click event
        inputElement.click();
        datePaymntControl?.setValue("");
        datePaymntControl?.markAsTouched();
        datePaymntControl?.markAsDirty();
        fixture.detectChanges();

        const formField = fixture.nativeElement as HTMLElement;
        const validationElement = formField.querySelector(
          `mat-error[data-testId="datePaymnt-validation"]`,
        );
        // Verify if datepicker's open method is called
        expect(datepickerElement.open).toHaveBeenCalled();

        expect(validationElement?.textContent.trim()).toBe(
          "La date de paiement est requis",
        );
        expect(datePaymntControl?.valid).toBeFalse();
      });

      describe("should payment method control", () => {
        it("should initialize   payment method controls and it  as valid if required and not selected", () => {
          const formGroup =
            component.subscriptionSteperForms.get("paymentForms");
          const titleControl = formGroup?.get("paymentMethod");

          const labelElement = fixture.debugElement.query(
            By.css("mat-label[for=paymentMethod]"),
          );
          titleControl?.setValue("");

          expect(titleControl).toBeTruthy(); // Form control exists
          expect(titleControl?.valid).toBeFalse(); // Initially invalid due to required validator
          expect(labelElement.nativeElement.textContent).toBe(
            "Type de paiement",
          );
          expect(titleControl?.valid).toBeFalse(); // Should be invalid initially
        });

        it(`should get payment method errors return " payment method validation" when  payment method is invalid and touched`, () => {
          const formGroup =
            component.subscriptionSteperForms.get("paymentForms");
          const paymentMethodControl = formGroup?.get("paymentMethod");

          paymentMethodControl?.markAsTouched();
          paymentMethodControl?.markAsDirty();
          paymentMethodControl?.setValue("");

          fixture.detectChanges();

          const formField = fixture.nativeElement as HTMLElement;
          const validationElement = formField.querySelector(
            `mat-error[data-testId="paymentMethod-validation"]`,
          );
          expect(validationElement?.textContent.trim()).toBe(
            "Le Type de paiement est requis",
          );
        });

        it(`should get  payment method  errors return undefined when  payment method is valid`, () => {
          const input = component.subscriptionSteperForms
            ?.get("paymentForms")
            ?.get("paymentMethod");
          // Set the control to be valid
          input?.setValue("MP001");
          input?.markAsTouched();
          input?.markAsDirty();
          fixture.detectChanges(); // trigger change detection
          const formField = fixture.nativeElement as HTMLElement;
          const validationElement = formField.querySelector(
            `mat-error[data-testId="paymentMethod-validation"]`,
          );
          expect(validationElement?.textContent).toBeUndefined();
        });

        it("should  payment method select an option and update the form control value", async () => {
          const matSelect = await loader.getHarness(MatSelectHarness);
          await matSelect.open(); // Opens the dropdown

          const options = await matSelect.getOptions();
          await options[0].click(); // Select the second option
          fixture.detectChanges();
          const formGroup =
            component.subscriptionSteperForms.get("paymentForms");
          const titleControl = formGroup?.get("paymentMethod");

          expect(titleControl?.value).toBe(component.paymentmethods[0].value);
          expect(titleControl?.valid).toBeTrue();
        });
      });

      describe("should  phone number  control", () => {
        it("should initialize  phone number controls", () => {
          const fullNameElement = fixture.nativeElement as HTMLElement;
          const label = fullNameElement.querySelector(
            "mat-label[for='phnPhoneNo']",
          );
          const input = fullNameElement.querySelector(
            'input[formControlName="phnPhoneNo"]',
          );

          const formGroup =
            component.subscriptionSteperForms.get("paymentForms");
          const phnPhoneNoControl = formGroup?.get("phnPhoneNo");

          expect(label).toBeTruthy();
          expect(input).toBeTruthy();
          expect(label?.textContent).toContain("Numéro de téléphone");
          expect(phnPhoneNoControl?.valid).toBeFalse();
        });

        it(`should get phoneErrors return "error message" when phone is invalid and touched`, () => {
          const formGroup =
            component.subscriptionSteperForms.get("paymentForms");
          const phnPhoneNoControl = formGroup?.get("phnPhoneNo");

          phnPhoneNoControl?.setValue("");
          phnPhoneNoControl?.markAsTouched();
          phnPhoneNoControl?.markAsDirty();

          fixture.detectChanges();

          const formField = fixture.nativeElement as HTMLElement;
          const validationElement = formField.querySelector(
            `mat-error[data-testId="phnPhoneNo-validation"]`,
          );
          expect(validationElement?.textContent.trim()).toBe(
            "Veuillez saisir le numéro de téléphone",
          );
        });

        it('should return "phone number warning" when phone has an invalid pattern and is dirty', () => {
          const phoneControl = component.subscriptionSteperForms.get(
            "paymentForms.phnPhoneNo",
          );
          phoneControl?.setValue("invalid"); // Set to a non-numeric string to trigger pattern error
          phoneControl?.markAsDirty();
          phoneControl?.updateValueAndValidity();
          fixture.detectChanges();

          expect(component.phnPhoneNoErrors).toBe("allow_only_number_warning");
        });

        it(`should get phoneErrors return undefined when phone is valid`, () => {
          const input = component.subscriptionSteperForms
            ?.get("paymentForms")
            ?.get("phnPhoneNo");
          // Set the control to be valid
          input?.setValue("1234567890");
          input?.markAsTouched();
          input?.markAsDirty();
          fixture.detectChanges(); // trigger change detection
          const formField = fixture.nativeElement as HTMLElement;
          const validationElement = formField.querySelector(
            `mat-error[data-testId="paymentForms-validation"]`,
          );
          expect(validationElement?.textContent).toBeUndefined();
        });
      });

      describe("should button", () => {
        it('should display the "Previous" button', () => {
          const previousButton = fixture.debugElement.query(
            By.css("#matStepperPrevious"),
          );
          expect(previousButton).toBeTruthy();
        });

        it('should display the "Save" button', () => {
          const saveButton = fixture.debugElement.query(By.css(".save-button"));
          expect(saveButton).toBeTruthy();
        });

        it('should disable "Save" button when form is invalid or isSubmitedLoading is true', () => {
          component.isSubmitedLoading = true;
          component.subscriptionSteperForms
            ?.get("paymentForms")
            ?.setErrors({ invalid: true });
          fixture.detectChanges();

          const saveButton = fixture.debugElement.query(
            By.css(".save-button"),
          ).nativeElement;
          expect(saveButton.disabled).toBeTrue();
        });

        it('should disable "Save" button when payment date is invalid', () => {
          // Simulate an invalid payment date control by adding an error to the control
          component.subscriptionSteperForms
            .get("paymentForms.paymentDate")
            ?.setErrors({ required: true });
          component.isSubmitedLoading = false; // Ensure loading state is false for the test
          fixture.detectChanges();

          const saveButton = fixture.debugElement.query(
            By.css(".save-button"),
          ).nativeElement;
          expect(saveButton.disabled).toBeTrue();
        });
      });
    });
  });
});
