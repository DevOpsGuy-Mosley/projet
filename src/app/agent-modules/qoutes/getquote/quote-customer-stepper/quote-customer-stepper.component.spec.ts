import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteCustomerStepperComponent } from "./quote-customer-stepper.component";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { MatDialogModule } from "@angular/material/dialog";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";

describe("QuoteCustomerStepperComponent", () => {
  let component: QuoteCustomerStepperComponent;
  let fixture: ComponentFixture<QuoteCustomerStepperComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QuoteCustomerStepperComponent],
      imports: [
        MatDialogModule,
        HttpClientTestingModule,
        NoopAnimationsModule,
        ...TRANSLATE_MODULES,
      ],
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
