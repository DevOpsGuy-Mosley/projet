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

describe("QuoteGetquoteAutoSubscriptionComponent", () => {
  let component: QuoteGetquoteAutoSubscriptionComponent;
  let fixture: ComponentFixture<QuoteGetquoteAutoSubscriptionComponent>;
  let formBuilder: FormBuilder;

  beforeEach(async () => {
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
  });
});
