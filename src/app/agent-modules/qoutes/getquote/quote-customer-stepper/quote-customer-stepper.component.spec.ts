import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteCustomerStepperComponent } from "./quote-customer-stepper.component";
import { SharedTestingModules } from "&app/@shares";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";

describe("QuoteCustomerStepperComponent", () => {
  let component: QuoteCustomerStepperComponent;
  let fixture: ComponentFixture<QuoteCustomerStepperComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteCustomerStepperComponent],
      imports: [SharedTestingModules, ...TRANSLATE_MODULES],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuoteCustomerStepperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
