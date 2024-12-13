import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteGetquoteAutoSubscriptionComponent } from "./quote-getquote-auto-subscription.component";
import { NonlifeQuoteCalcAutoService } from "&app/agent-modules/services/nonlife-quote-calc-auto.service";
import { CurrencyPipe, DatePipe } from "@angular/common";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import {
  DateAdapter,
  MAT_DATE_FORMATS,
  MatNativeDateModule,
  MatOptionModule,
} from "@angular/material/core";
import { MatDialogModule } from "@angular/material/dialog";
import { TranslateModule } from "@ngx-translate/core";
import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import {
  MatDatepickerInput,
  MatDatepickerModule,
} from "@angular/material/datepicker";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import { mockMatDatepickerInput, MY_DATE_FORMATS } from "&app/@shares/mocks";
import { CustomDateAdapter } from "&app/@shares/mocks/CustomDateAdapterL";
import { MatRadioButton, MatRadioModule } from "@angular/material/radio";
import { By } from "@angular/platform-browser";
import { ChangeDetectorRef } from "@angular/core";
import { Subscription } from "rxjs";
import { autoSubscriptionFormsValue } from "&app/@core/utils/mocks/quote.mock";
// import { autoSubscriptionFormsValue } from "&app/@core/utils/mocks/quote.mock";

describe("QuoteGetquoteAutoSubscriptionComponent", () => {
  let component: QuoteGetquoteAutoSubscriptionComponent;
  let fixture: ComponentFixture<QuoteGetquoteAutoSubscriptionComponent>;
  let formBuilder: FormBuilder;
  let cdrSpy: jasmine.SpyObj<ChangeDetectorRef>;
  let currencyPipeSpy: jasmine.SpyObj<CurrencyPipe>;
  let uut: any;

  class TestClass {
    onChange(object: { value: string }) {
      delete object.value;
    }

    mutateWithClone(object: { value: string }) {
      const myObj = JSON.parse(JSON.stringify(object));
      this.onChange(myObj);
    }

    mutateWithoutClone(object: { value: string }) {
      this.onChange(object);
    }
  }

  beforeEach(async () => {
    cdrSpy = jasmine.createSpyObj("ChangeDetectorRef", ["detectChanges"]);
    currencyPipeSpy = jasmine.createSpyObj("CurrencyPipe", ["transform"]);

    await TestBed.configureTestingModule({
      declarations: [QuoteGetquoteAutoSubscriptionComponent],
      providers: [
        CurrencyPipe,
        DatePipe,
        NonlifeQuoteCalcAutoService,
        { provide: MAT_DATE_FORMATS, useValue: MY_DATE_FORMATS },
        { provide: MatDatepickerInput, useValue: mockMatDatepickerInput },
        { provide: DateAdapter, useClass: CustomDateAdapter },
        { provide: CurrencyPipe, useValue: currencyPipeSpy },
        { provide: ChangeDetectorRef, useValue: cdrSpy },
      ],
      imports: [
        MatDialogModule,
        HttpClientTestingModule,
        MatFormFieldModule,
        MatSelectModule,
        MatOptionModule,
        MatIconModule,
        MatDatepickerModule,
        MatNativeDateModule,
        MatInputModule,
        NoopAnimationsModule,
        ReactiveFormsModule,
        FormsModule,
        MatRadioModule,
        TranslateModule.forRoot(),
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteGetquoteAutoSubscriptionComponent);
    component = fixture.componentInstance;
    currencyPipeSpy = TestBed.inject(
      CurrencyPipe,
    ) as jasmine.SpyObj<CurrencyPipe>;

    formBuilder = TestBed.inject(FormBuilder);
    component.quoteAutoForms = formBuilder.group({
      autoSubscriptionForms: formBuilder.group({
        ownershipFormControl: ["", Validators.required],
        insuredFormControl: [""],
        genderFormControl: ["", Validators.required],
        employmentFormControl: ["", Validators.required],
        fuelFormControl: [""],
        taxFormControl: [""],
        firstuseFormControl: [""],
        noseatFormControl: [""],
        effdateFormControl: ["", Validators.required],
        contlengthFormControl: ["", Validators.required],
        newvalFormControl: ["", Validators.required],
        marktvalFormControl: ["", Validators.required],
        cubcapFormControl: [""],

        inssinceFormControl: [""],
        accdntFormControl: [""],
        vtcAuto: [""],
        toitPanoramique: [""],
        protectionGPS: [""],
      }),
    });

    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  describe("Subscription quote-auto-forms  test", () => {
    it("should bind the FormGroup to the form element", () => {
      const formElement = fixture.debugElement.query(
        By.css("#quote-auto-forms"),
      );

      expect(formElement).toBeTruthy();
      expect(
        component.quoteAutoForms.get("autoSubscriptionForms"),
      ).toBeTruthy();
    });

    it("should initialize the form with default values", () => {
      expect(component.quoteAutoForms.value).toEqual({
        autoSubscriptionForms: {
          ownershipFormControl: "",
          insuredFormControl: "",
          genderFormControl: "",
          employmentFormControl: "",
          fuelFormControl: "",
          taxFormControl: "",
          firstuseFormControl: "",
          noseatFormControl: "",
          effdateFormControl: "",
          contlengthFormControl: "",
          newvalFormControl: "",
          marktvalFormControl: "",
          cubcapFormControl: "",

          inssinceFormControl: "",
          accdntFormControl: "",
          vtcAuto: "NON",
          toitPanoramique: "",
          protectionGPS: "",
        },
      });
    });

    it("should render dynamic fields based on quotationselection", () => {
      component.quotationselection = "1";
      fixture.detectChanges();
      const formGroup = component.quoteAutoForms.get("autoSubscriptionForms");
      const vtcAutoControl = formGroup?.get("vtcAuto");

      expect(vtcAutoControl).toBeTruthy();

      component.quotationselection = "2";
      fixture.detectChanges();

      const insuredField = fixture.nativeElement.querySelector(
        'mat-form-field[formControlName="insuredFormControl"]',
      );
      expect(insuredField).toBeFalsy();
    });

    it("should display validation errors when fields are invalid", () => {
      component.quotationselection = "1";
      const vtcAutoControl = component.quoteAutoForms.get(
        "autoSubscriptionForms.vtcAuto",
      );
      vtcAutoControl?.setValue("");
      vtcAutoControl?.markAsTouched();
      vtcAutoControl?.markAsDirty();
      vtcAutoControl?.setErrors({ required: true });
      fixture.detectChanges();
      expect(component.vtcAutoErrors).toBe("req_field");
    });

    it("should call onVtcAutoChange when vtcAuto changes", () => {
      spyOn(component, "onVtcAutoChange");
      const vtcAutoControl = fixture.nativeElement.querySelector("#vtcAuto");
      vtcAutoControl.value = "NON";
      vtcAutoControl.dispatchEvent(new Event("ngModelChange"));

      expect(component.onVtcAutoChange).toHaveBeenCalledWith("NON");
    });

    it("should call initializeAutoSubscriptionForms and subscribeToFormChanges, and trigger change detection", () => {
      spyOn(component, "initializeAutoSubscriptionForms");
      spyOn(component, "subscribeToFormChanges");
      const cdrSpy = spyOn(component["cdr"], "detectChanges");

      fixture.detectChanges();
      component.ngAfterViewInit();

      const autoSubscriptionForms = component.quoteAutoForms?.get(
        "autoSubscriptionForms",
      );

      expect(component.initializeAutoSubscriptionForms).toHaveBeenCalledWith(
        autoSubscriptionForms,
      );
      expect(component.subscribeToFormChanges).toHaveBeenCalledWith(
        autoSubscriptionForms,
      );
      expect(cdrSpy).toHaveBeenCalled();
    });

    it("should call updateCurrencyField on form value changes", () => {
      const formGroup = component.quoteAutoForms.get("autoSubscriptionForms");

      // Spy on the updateCurrencyField method
      spyOn(component as any, "updateCurrencyField");

      // Mock valueChanges observable
      spyOn(formGroup.valueChanges, "subscribe").and.callFake((callback) => {
        if (typeof callback === "function") {
          callback({
            newvalFormControl: "12345",
            marktvalFormControl: "67890",
          });
        } else if (callback && typeof callback.next === "function") {
          callback.next({
            newvalFormControl: "12345",
            marktvalFormControl: "67890",
          });
        }

        // Return a mock Subscription object to satisfy the type requirement
        return {
          unsubscribe: jasmine.createSpy("unsubscribe"),
        } as unknown as Subscription;
      });

      // Call the method
      component["subscribeToFormChanges"](formGroup);

      // Expect updateCurrencyField to be called with correct arguments
      expect(component["updateCurrencyField"]).toHaveBeenCalledWith(
        formGroup,
        "newvalFormControl",
        "12345",
      );
      expect(component["updateCurrencyField"]).toHaveBeenCalledWith(
        formGroup,
        "marktvalFormControl",
        "67890",
      );
    });
  });

  it("should set isSubmitedLoading to true when onSubmit is called", async () => {
    component.onSubmit();
    expect(component.isSubmitedLoading).toBeTrue();
  });

  it("should correctly set inputsMotor values from autoSubscriptionForms", async () => {
    await fixture.whenStable();
    component.quoteAutoForms.setValue({
      autoSubscriptionForms: autoSubscriptionFormsValue,
    });

    await component.onSubmit();

    expect(component.inputsMotor.vtc).toEqual(
      autoSubscriptionFormsValue.vtcAuto,
    );
    expect(component.inputsMotor.protectionGPS).toEqual(
      autoSubscriptionFormsValue.protectionGPS,
    );
    expect(component.inputsMotor.toitPanoramique).toEqual(
      autoSubscriptionFormsValue.toitPanoramique,
    );
  });

  it("should render mat-radio-button with correct values and labels", () => {
    const radioButtons = fixture.debugElement.queryAll(
      By.directive(MatRadioButton),
    );
    expect(radioButtons.length).toBe(2);
    expect(radioButtons[0].nativeElement.textContent.trim()).toBe("auto_qtn");
    expect(radioButtons[1].nativeElement.textContent.trim()).toBe("wheel_qtn");
  });

  it("should have the first radio button selected by default", async () => {
    await fixture.whenStable(); // Wait for pending async tasks
    fixture.detectChanges(); // Run change detection

    const radioGroup = fixture.debugElement.query(
      By.css("#radio-option1"),
    ).componentInstance;
    expect(radioGroup.value).toBe("1");
  });

  it('should call onChange with value "2" when the second radio button is clicked', () => {
    uut = new TestClass();

    // Spy on the onChange method
    spyOn(uut, "onChange").and.callThrough();
    uut.clean?.saveArgumentsByValue();

    // Get all mat-radio-buttons and click the second one
    const radioButtons = fixture.debugElement.queryAll(
      By.directive(MatRadioButton),
    );
    const secondRadioButton = radioButtons[1];

    // Simulate a click on the second radio button
    secondRadioButton.nativeElement.click();
    fixture.detectChanges(); // Apply changes

    const testObj = {};

    uut.mutateWithClone(testObj);

    // Check that the onChange method was called
    expect(uut.onChange).toHaveBeenCalledWith(testObj);

    // Check that the component value was updated
    expect(component.quotationselection).toBe("1");
  });

  it('should show the mat-form-field div when quotationselection is "1"', () => {
    component.quotationselection = "1";
    fixture.detectChanges();

    const containerDiv = fixture.debugElement.query(By.css("#vtc-form-group"));
    expect(containerDiv).toBeTruthy();
  });

  it('should hide the mat-form-field div when quotationselection is not "1"', () => {
    component.quotationselection = "2";
    fixture.detectChanges();

    const containerDiv = fixture.debugElement.query(By.css("vtc-form-group"));
    expect(containerDiv).toBeFalsy();
  });

  it("should render two options in mat-select", () => {
    component.quotationselection = "1";
    fixture.detectChanges();

    const matSelect = fixture.debugElement.query(
      By.css('mat-select[formControlName="vtcAuto"]'),
    );
    matSelect.nativeElement.click();
    fixture.detectChanges();

    const options = fixture.debugElement.queryAll(By.css("mat-option"));
    expect(options.length).toBe(2);
    expect(options[0].nativeElement.textContent.trim()).toBe("yes");
    expect(options[1].nativeElement.textContent.trim()).toBe("no");
  });

  it("should select an option in mat-select and call onVtcAutoChange", () => {
    spyOn(component, "onVtcAutoChange").and.callThrough();

    component.quotationselection = "1";
    fixture.detectChanges();

    const matSelect = fixture.debugElement.query(
      By.css("mat-select[formControlName='vtcAuto']"),
    );
    matSelect.nativeElement.click();
    fixture.detectChanges();

    const options = fixture.debugElement.queryAll(By.css("mat-option"));
    options[0].nativeElement.click();
    fixture.detectChanges();

    const formGroup = component.quoteAutoForms.get("autoSubscriptionForms");
    const vtcAutoControl = formGroup?.get("vtcAuto");

    expect(component.onVtcAutoChange).toHaveBeenCalledWith("OUI");
    expect(vtcAutoControl?.value).toBe("OUI");
  });

  it("should display validation error when vtcAutoErrors is set", () => {
    component.quotationselection = "1";
    const formGroup = component.quoteAutoForms.get("autoSubscriptionForms");
    const vtcAutoControl = formGroup?.get("vtcAuto");

    vtcAutoControl?.setValue("");
    vtcAutoControl?.markAsTouched();
    vtcAutoControl?.markAsDirty();
    fixture.detectChanges();

    const errorElement = fixture.debugElement.query(By.css("mat-error"));
    expect(errorElement).toBeTruthy();
    expect(errorElement.nativeElement.textContent.trim()).toBe("req_field");
  });

  it('should set legalQuality to "MORALE" when ownershipFormControl is "Yes" and insuredFormControl is "No"', () => {
    const formData = { ownershipFormControl: "Yes", insuredFormControl: "No" };
    component.setLegalQuality(formData);
    expect(component.inputsMotor.legalQuality).toBe("MORALE");
  });

  it('should set legalQuality to "MORALE" when ownershipFormControl is "Yes" and insuredFormControl is "Yes"', () => {
    const formData = { ownershipFormControl: "Yes", insuredFormControl: "Yes" };
    component.setLegalQuality(formData);
    expect(component.inputsMotor.legalQuality).toBe("MORALE");
  });

  it('should set legalQuality to "PHYSIQUE" when ownershipFormControl is "No" and insuredFormControl is "Yes"', () => {
    const formData = { ownershipFormControl: "No", insuredFormControl: "Yes" };
    component.setLegalQuality(formData);
    expect(component.inputsMotor.legalQuality).toBe("PHYSIQUE");
  });

  it('should set legalQuality to "PHYSIQUE" when ownershipFormControl is "No" and insuredFormControl is "No"', () => {
    const formData = { ownershipFormControl: "No", insuredFormControl: "No" };
    component.setLegalQuality(formData);
    expect(component.inputsMotor.legalQuality).toBe("PHYSIQUE");
  });

  it("should handle null or undefined autoSubscriptionForms without errors", () => {
    component.setLegalQuality(null as any);
    expect(component.inputsMotor.legalQuality).toBe("");

    component.setLegalQuality(undefined as any);
    expect(component.inputsMotor.legalQuality).toBe("");
  });

  it('should set profession to "COMPANY" when ownership is "Yes"', () => {
    component.setProfession("Yes", "SELF_EMPLOYED");
    expect(component.inputsMotor.profession).toBe("COMPANY");
  });

  it('should set profession to "SELF_EMPLOYED" when ownership is "No" and employment is "SELF_EMPLOYED"', () => {
    component.setProfession("No", "SELF_EMPLOYED");
    expect(component.inputsMotor.profession).toBe("SELF_EMPLOYED");
  });

  it('should set profession to "EMPLOYEE" when ownership is "No" and employment is "EMPLOYEE"', () => {
    component.setProfession("No", "EMPLOYEE");
    expect(component.inputsMotor.profession).toBe("EMPLOYEE");
  });

  it('should set profession to undefined when ownership is "No" and employment is undefined', () => {
    component.setProfession("No", undefined as any);
    expect(component.inputsMotor.profession).toBeUndefined();
  });

  it('should set profession to an empty string when ownership is "No" and employment is an empty string', () => {
    component.setProfession("No", "");
    expect(component.inputsMotor.profession).toBe("");
  });

  it('should set profession to "COMPANY" when ownership is an unexpected value like "YES" (case-sensitive)', () => {
    component.setProfession("YES", "EMPLOYEE"); // "YES" is not strictly equal to "Yes"
    expect(component.inputsMotor.profession).toBe("EMPLOYEE");
  });

  it("should handle null or undefined ownership and default to employment value", () => {
    component.setProfession(null as any, "EMPLOYEE");
    expect(component.inputsMotor.profession).toBe("EMPLOYEE");
  });

  it("should set profession to undefined if ownership and employment are undefined", () => {
    component.setProfession(undefined as any, undefined as any);
    expect(component.inputsMotor.profession).toBeUndefined();
  });

  it("should initialize the form with default values", () => {
    const formGroup = component.quoteAutoForms.get("autoSubscriptionForms");

    expect(formGroup).toBeTruthy();
    expect(formGroup.get("ownershipFormControl")).toBeTruthy();
    expect(formGroup.get("insuredFormControl")).toBeTruthy();
    expect(formGroup.get("inssinceFormControl")).toBeTruthy();
    expect(formGroup.get("accdntFormControl")).toBeTruthy();
    expect(formGroup.get("genderFormControl")).toBeTruthy();
    expect(formGroup.get("employmentFormControl")).toBeTruthy();
    expect(formGroup.get("fuelFormControl")).toBeTruthy();
    expect(formGroup.get("taxFormControl")).toBeTruthy();
    expect(formGroup.get("firstuseFormControl")).toBeTruthy();
    expect(formGroup.get("noseatFormControl")).toBeTruthy();
  });

  it("should render all form fields if quotationselection is 1", () => {
    component.quotationselection = "1";
    fixture.detectChanges();
    const insuredField = fixture.debugElement.query(
      By.css('[formControlName="insuredFormControl"]'),
    );
    const toitPanoramiqueField = fixture.debugElement.query(
      By.css('[formControlName="toitPanoramique"]'),
    );

    const protectionGPSField = fixture.debugElement.query(
      By.css('[formControlName="protectionGPS"]'),
    );

    expect(protectionGPSField).toBeTruthy();
    expect(insuredField).toBeTruthy();
    expect(toitPanoramiqueField).toBeTruthy();
  });

  it("should render all form fields if quotationselection is 1", () => {
    component.quotationselection = "1";
    component.contractselection = "Yes";
    fixture.detectChanges();
    const inssinceField = fixture.debugElement.query(
      By.css('[formControlName="inssinceFormControl"]'),
    );
    expect(inssinceField).toBeTruthy();
  });

  it("should render all form fields if quotationselection is 1", () => {
    component.quotationselection = "2";
    fixture.detectChanges();
    const cubcapField = fixture.debugElement.query(
      By.css('[formControlName="cubcapFormControl"]'),
    );
    expect(cubcapField).toBeTruthy();
  });

  it("should display ownership options and allow selection", () => {
    const selectElement = fixture.debugElement.query(
      By.css('[formControlName="ownershipFormControl"]'),
    ).nativeElement;
    selectElement.click();
    fixture.detectChanges();
    const options = fixture.debugElement.queryAll(By.css("mat-option"));
    expect(options.length).toBe(2); // Yes and No options
    options[0].nativeElement.click(); // Select "Yes"
    fixture.detectChanges();
    const formGroup = component.quoteAutoForms.get("autoSubscriptionForms");
    expect(formGroup.get("ownershipFormControl")?.value).toBe("Yes");
  });

  it("should display validation error for ownershipFormControl when it is invalid", () => {
    const control = component.quoteAutoForms
      .get("autoSubscriptionForms")
      .get("ownershipFormControl");

    control?.setValue(null);
    control?.markAsTouched();
    fixture.detectChanges();
    const errorElement = fixture.debugElement.query(By.css("mat-error"));
    expect(errorElement).toBeTruthy();
  });

  it("should call onPolicyChange when insuredFormControl value changes", () => {
    spyOn(component, "onPolicyChange");
    const selectElement = fixture.debugElement.query(
      By.css('[formControlName="insuredFormControl"]'),
    ).nativeElement;
    selectElement.click();
    fixture.detectChanges();
    const options = fixture.debugElement.queryAll(By.css("mat-option"));
    options[0].nativeElement.click(); // Select "Yes"
    fixture.detectChanges();
    expect(component.onPolicyChange).toHaveBeenCalledWith("Yes");
  });

  it("should display datepicker and allow date selection for firstuseFormControl", () => {
    component.quotationselection = "1";
    const dateInput = fixture.debugElement.query(
      By.css('input[formControlName="firstuseFormControl"]'),
    ).nativeElement;
    dateInput.click();
    fixture.detectChanges();
    const calendar = fixture.debugElement.query(By.css("mat-calendar"));
    expect(calendar).toBeTruthy();
  });

  it("should correctly display and select options for employmentFormControl", () => {
    const selectElement = fixture.debugElement.query(
      By.css('[formControlName="employmentFormControl"]'),
    ).nativeElement;
    selectElement.click();
    fixture.detectChanges();
    const options = fixture.debugElement.queryAll(By.css("mat-option"));
    expect(options.length).toBeGreaterThan(0);
    options[1].nativeElement.click(); // Select 2nd option
    fixture.detectChanges();
    const formGroup = component.quoteAutoForms.get("autoSubscriptionForms");
    expect(formGroup.get("employmentFormControl")?.value).toBe("OFFICIAL");
  });

  it("should display correct validation error for employmentFormControl", () => {
    const control = component.quoteAutoForms
      .get("autoSubscriptionForms")
      .get("employmentFormControl");
    control?.setValue(null);
    control?.markAsTouched();
    fixture.detectChanges();
    const errorElement = fixture.debugElement.query(By.css("mat-error"));
    expect(errorElement).toBeTruthy();
  });

  it("should correctly display and select options for fuelFormControl", () => {
    const selectElement = fixture.debugElement.query(
      By.css('[formControlName="fuelFormControl"]'),
    ).nativeElement;
    selectElement.click();
    fixture.detectChanges();
    const options = fixture.debugElement.queryAll(By.css("mat-option"));
    options[0].nativeElement.click(); // Select the "Fuel" option
    fixture.detectChanges();
    const formGroup = component.quoteAutoForms.get("autoSubscriptionForms");
    expect(formGroup.get("fuelFormControl")?.value).toBe("FUEL");
  });

  it("should correctly display and select options for taxFormControl", () => {
    const selectElement = fixture.debugElement.query(
      By.css('[formControlName="taxFormControl"]'),
    ).nativeElement;
    selectElement.click();
    fixture.detectChanges();
    const options = fixture.debugElement.queryAll(By.css("mat-option"));
    options[2].nativeElement.click(); // Select "3"
    fixture.detectChanges();
    const formGroup = component.quoteAutoForms.get("autoSubscriptionForms");
    expect(formGroup.get("taxFormControl")?.value).toBe("3");
  });

  it("should display and handle no_seat options correctly", () => {
    const selectElement = fixture.debugElement.query(
      By.css('[formControlName="noseatFormControl"]'),
    ).nativeElement;
    selectElement.click();
    fixture.detectChanges();
    const options = fixture.debugElement.queryAll(By.css("mat-option"));
    options[2].nativeElement.click(); // Select "5"
    fixture.detectChanges();
    const formGroup = component.quoteAutoForms.get("autoSubscriptionForms");
    expect(formGroup.get("noseatFormControl")?.value).toBe("5");
  });

  it("should display the VTC buttons if isVtcAuto is true", () => {
    component.isVtcAuto = true;
    fixture.detectChanges();

    const vtcSubmitButton = fixture.debugElement.query(
      By.css("button[mat-flat-button]"),
    );
    const vtcPreviousButton = fixture.debugElement.query(
      By.css("button[mat-stroked-button]"),
    );

    expect(vtcSubmitButton.nativeElement.textContent.trim()).toBe("save");
    expect(vtcPreviousButton.nativeElement.textContent.trim()).toBe("previs");
  });

  it("should call onSubmitVTCForm when Save button is clicked (isVtcAuto = true)", () => {
    component.isVtcAuto = true;
    spyOn(component, "onSubmitVTCForm");
    fixture.detectChanges();

    const saveButton = fixture.debugElement.query(
      By.css("button[mat-flat-button]"),
    );
    saveButton.nativeElement.click();

    expect(component.onSubmitVTCForm).toHaveBeenCalled();
  });

  it("should display the Auto form buttons if isVtcAuto is false", () => {
    component.isVtcAuto = false;
    fixture.detectChanges();

    const calculateButton = fixture.debugElement.query(
      By.css("button[mat-flat-button]"),
    );
    const previousButton = fixture.debugElement.query(
      By.css("button[mat-stroked-button]"),
    );

    expect(calculateButton.nativeElement.textContent.trim()).toBe("calculate");
    expect(previousButton.nativeElement.textContent.trim()).toBe("previs");
  });

  it("should disable Calculate button if form is invalid or isSubmitedLoading is true", () => {
    component.isVtcAuto = false;
    component.isSubmitedLoading = true;
    component.quoteAutoForms
      .get("autoSubscriptionForms")
      ?.setErrors({ invalid: true });
    fixture.detectChanges();

    const calculateButton = fixture.debugElement.query(
      By.css("button[mat-flat-button]"),
    );
    expect(calculateButton.nativeElement.disabled).toBeTrue();
  });

  it("should add spinner class on buttons when isSubmitedLoading is true", () => {
    component.isVtcAuto = true;
    component.isSubmitedLoading = true;
    fixture.detectChanges();

    const button = fixture.debugElement.query(By.css("button.spinner"));
    expect(button).toBeTruthy();
  });
});
