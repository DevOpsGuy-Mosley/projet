import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteGetquoteAutoSubscriptionComponent } from "./quote-getquote-auto-subscription.component";
import { NonlifeQuoteCalcAutoService } from "&app/agent-modules/services/nonlife-quote-calc-auto.service";
import { CurrencyPipe, DatePipe } from "@angular/common";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import {
  DateAdapter,
  MAT_DATE_FORMATS,
  MatOptionModule,
} from "@angular/material/core";
import { MatDialogModule } from "@angular/material/dialog";
import { TranslateModule } from "@ngx-translate/core";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import {
  MatDatepickerInput,
  MatDatepickerModule,
} from "@angular/material/datepicker";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import { mockMatDatepickerInput } from "&app/@shares/mocks";
import { CustomDateAdapter } from "&app/@shares/mocks/CustomDateAdapterL";
import { MatRadioModule } from "@angular/material/radio";
import { By } from "@angular/platform-browser";
import { ChangeDetectorRef } from "@angular/core";
import { Subscription } from "rxjs";

describe("QuoteGetquoteAutoSubscriptionComponent", () => {
  let component: QuoteGetquoteAutoSubscriptionComponent;
  let fixture: ComponentFixture<QuoteGetquoteAutoSubscriptionComponent>;
  let formBuilder: FormBuilder;
  let cdrSpy: jasmine.SpyObj<ChangeDetectorRef>;
  let currencyPipeSpy: jasmine.SpyObj<CurrencyPipe>;

  beforeEach(async () => {
    cdrSpy = jasmine.createSpyObj("ChangeDetectorRef", ["detectChanges"]);
    currencyPipeSpy = jasmine.createSpyObj("CurrencyPipe", ["transform"]);

    await TestBed.configureTestingModule({
      declarations: [QuoteGetquoteAutoSubscriptionComponent],
      providers: [
        CurrencyPipe,
        DatePipe,
        DateAdapter,
        NonlifeQuoteCalcAutoService,
        { provide: MAT_DATE_FORMATS, useValue: {} },
        { provide: MatDatepickerInput, useValue: mockMatDatepickerInput },
        { provide: DateAdapter, useClass: CustomDateAdapter },
        { provide: ChangeDetectorRef, useValue: cdrSpy },
        { provide: CurrencyPipe, useValue: currencyPipeSpy },
      ],
      imports: [
        MatDialogModule,
        HttpClientTestingModule,
        MatFormFieldModule,
        ReactiveFormsModule,
        MatInputModule,
        MatSelectModule,
        MatOptionModule,
        MatIconModule,
        MatDatepickerModule,
        NoopAnimationsModule,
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

    // it("should transform and patch form control values correctly", () => {
    //   const formGroup = component.quoteAutoForms.get("autoSubscriptionForms");
    //   // Mock the CurrencyPipe transformation
    //   // currencyPipeSpy.transform.and.callFake((value: any) => {
    //   //   if (value) {
    //   //     return `CAD ${value}`;
    //   //   }
    //   //   return "";
    //   // });

    //   // Spy on patchValue to verify the changes
    //   spyOn(formGroup, "patchValue");

    //   // Simulate value changes
    //   formGroup.valueChanges.subscribe(() => {
    //     component["updateCurrencyField"](
    //       formGroup,
    //       "newvalFormControl",
    //       "12345abc",
    //     );
    //     component["updateCurrencyField"](
    //       formGroup,
    //       "marktvalFormControl",
    //       "67890xyz",
    //     );
    //   });

    //   // Trigger the valueChanges subscription
    //   formGroup.patchValue({
    //     newvalFormControl: "12345abc",
    //     marktvalFormControl: "67890xyz",
    //   });

    //   // Expect patchValue to be called with the transformed values
    //   expect(currencyPipeSpy.transform).toHaveBeenCalledWith(
    //     "12345",
    //     "CAD",
    //     "",
    //     "1.0-0",
    //     "fr",
    //   );
    //   expect(currencyPipeSpy.transform).toHaveBeenCalledWith(
    //     "67890",
    //     "CAD",
    //     "",
    //     "1.0-0",
    //     "fr",
    //   );

    //   expect(formGroup.patchValue).toHaveBeenCalledWith(
    //     { newvalFormControl: "CAD 12345" },
    //     { emitEvent: false },
    //   );
    //   expect(formGroup.patchValue).toHaveBeenCalledWith(
    //     { marktvalFormControl: "CAD 67890" },
    //     { emitEvent: false },
    //   );
    // });
  });
});
