import { ComponentFixture, TestBed } from "@angular/core/testing";

import { MrhSubscriptionPaiementComponent } from "./mrh-subscription-paiement.component";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { TranslateModule } from "@ngx-translate/core";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { By } from "@angular/platform-browser";

describe("MrhSubscriptionPaiementComponent", () => {
  let component: MrhSubscriptionPaiementComponent;
  let fixture: ComponentFixture<MrhSubscriptionPaiementComponent>;
  let formBuilder: FormBuilder;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MrhSubscriptionPaiementComponent],
      imports: [
        TranslateModule.forRoot(),
        ReactiveFormsModule,
        MatFormFieldModule,
        MatInputModule,
        NoopAnimationsModule,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MrhSubscriptionPaiementComponent);
    component = fixture.componentInstance;

    formBuilder = TestBed.inject(FormBuilder);

    component.subscriptionSteperForms = formBuilder.group({
      mrhpaymentForms: formBuilder.group({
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

  describe("should have mrh subscription paiement forms summary", () => {
    it("should bind the FormGroup to the form element", () => {
      const formElement = fixture.debugElement.query(
        By.css("#mrhSubscriptionPaiement"),
      );

      expect(formElement).toBeTruthy();
      expect(
        component.subscriptionSteperForms.get("mrhpaymentForms"),
      ).toBeTruthy();
    });
  });
  describe("should have product name  control", () => {
    it("has product name input", () => {
      const formGroup =
        component.subscriptionSteperForms.get("mrhpaymentForms");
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
      const formGroup =
        component.subscriptionSteperForms.get("mrhpaymentForms");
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
        "productFieldRequired",
      );
      expect(productNameControl?.valid).toBeFalse();
    });

    it(`should get  product name errors return undefined when product name is valid`, () => {
      const input = component.subscriptionSteperForms
        ?.get("mrhpaymentForms")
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
});
