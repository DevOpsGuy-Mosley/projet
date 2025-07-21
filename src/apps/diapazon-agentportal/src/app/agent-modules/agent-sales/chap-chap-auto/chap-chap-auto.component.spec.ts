import { ComponentFixture, TestBed } from "@angular/core/testing";

import { ChapChapAutoComponent } from "./chap-chap-auto.component";
import { MatStepperModule } from "@angular/material/stepper";
import { FormBuilder, ReactiveFormsModule } from "@angular/forms";
import {
  TranslateFakeLoader,
  TranslateLoader,
  TranslateModule,
} from "@ngx-translate/core";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { Energy } from "&app/agent-modules/models/commonDS";
import { AutoChapChapFormulas } from "../models/chap-chap-auto.modules";
import { By } from "@angular/platform-browser";
import { NO_ERRORS_SCHEMA } from "@angular/core";

describe("ChapChapAutoComponent", () => {
  let component: ChapChapAutoComponent;
  let fixture: ComponentFixture<ChapChapAutoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        ChapChapAutoComponent,
        MatStepperModule,
        ReactiveFormsModule,
        BrowserAnimationsModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useClass: TranslateFakeLoader,
          },
        }),
      ],
      providers: [FormBuilder],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();

    fixture = TestBed.createComponent(ChapChapAutoComponent);
    component = fixture.componentInstance;
    component.handlerSubscriptionChapChapForm();
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should initialize subscriptionChapChapForms with correct structure", () => {
    const form = component.subscriptionChapChapForms;
    expect(form).toBeTruthy();
    expect(form.get("vehicleSpecificationsForm")).toBeTruthy();

    const subForm = form.get("vehicleSpecificationsForm");

    expect(subForm?.get("energy")?.value).toBe(Energy.DEFAULT);
    expect(subForm?.get("fiscalPower")?.value).toBe("");
    expect(subForm?.get("numberSeats")?.value).toBe(0);
    expect(
      subForm?.get("dateFirstCirculation")?.value instanceof Date,
    ).toBeTrue();
    expect(subForm?.get("formulas")?.value).toBe(AutoChapChapFormulas.DEFAULT);
    expect(subForm?.get("contractDuration")?.value).toBe("");
    expect(subForm?.get("newValue")?.value).toBe("");
    expect(subForm?.get("marketValue")?.value).toBe("");
  });

  it("should have required validators on all controls", () => {
    const subForm = component.subscriptionChapChapForms.get(
      "vehicleSpecificationsForm",
    );

    for (const controlName of [
      "energy",
      "fiscalPower",
      "numberSeats",
      "DateFirstCirculation",
      "formulas",
      "contractDuration",
      "newValue",
      "marketValue",
    ]) {
      const control = subForm?.get(controlName);
      control?.setValue(null); // or empty string
      expect(control?.valid)
        .withContext(`Control '${controlName}' should be invalid when empty`)
        .toBeFalse();
      expect(control?.hasError("required")).toBeTrue();
    }
  });

  describe("'mat horizontal stepper'", () => {
    it("should display the correct step label", () => {
      fixture.detectChanges(); // Ensure the component is fully initialized
      const stepLabel = fixture.nativeElement.querySelector(".state-label");
      expect(stepLabel.textContent).toContain("step 1/2");
    });
  });

  it("should render 3 radio buttons", () => {
    const radioButtons = fixture.debugElement.queryAll(
      By.css("mat-radio-button"),
    );
    expect(radioButtons.length).toBe(3);
  });

  it("should call handlerAutoTypeSelected when a radio button is selected", () => {
    spyOn(component, "handlerAutoTypeSelected").and.callThrough();

    // Get the second radio input (CAT402)
    const radioInput = fixture.debugElement.queryAll(
      By.css("input[type=radio]"),
    )[1];

    // Mark the radio input as selected
    radioInput.nativeElement.checked = true;

    // Dispatch a change event
    radioInput.nativeElement.dispatchEvent(new Event("change"));
    fixture.detectChanges();

    // Assert
    expect(component.handlerAutoTypeSelected).toHaveBeenCalled();
    expect(component.selectedType).toBe("402");
  });
});
