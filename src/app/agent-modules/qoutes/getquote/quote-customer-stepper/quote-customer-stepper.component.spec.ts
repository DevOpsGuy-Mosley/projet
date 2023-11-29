import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteCustomerStepperComponent } from "./quote-customer-stepper.component";

describe("QuoteCustomerStepperComponent", () => {
  let component: QuoteCustomerStepperComponent;
  let fixture: ComponentFixture<QuoteCustomerStepperComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteCustomerStepperComponent],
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
