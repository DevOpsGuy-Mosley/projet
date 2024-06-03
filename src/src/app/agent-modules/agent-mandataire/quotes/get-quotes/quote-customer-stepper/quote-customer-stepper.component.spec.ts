import { ComponentFixture, TestBed } from "@angular/core/testing";

import { QuoteCustomerStepperComponent } from "./quote-customer-stepper.component";
import { TRANSLATE_MODULES } from "&app/@shares/share.module";
import { HttpClientTestingModule } from "@angular/common/http/testing";
import { MatLegacyDialogModule as MatDialogModule } from "@angular/material/legacy-dialog";
import { NoopAnimationsModule } from "@angular/platform-browser/animations";
import { MatLegacyFormFieldModule as MatFormFieldModule } from "@angular/material/legacy-form-field";
import { MatLegacyInputModule as MatInputModule } from "@angular/material/legacy-input";
import { MatLegacyTableModule as MatTableModule } from "@angular/material/legacy-table";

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
