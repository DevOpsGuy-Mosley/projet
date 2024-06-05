import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteCustomerStepperComponent } from "./quote-customer-stepper.component";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { MatDialogModule } from "@angular/material/dialog";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatTableModule } from "@angular/material/table";
import { it } from "@faker-js/faker";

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
        MatFormFieldModule,
        MatInputModule,
        MatTableModule,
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
